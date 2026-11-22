import { and, asc, desc, eq, sql } from "drizzle-orm";
import { writeCoachReply, writePlanIntro } from "./ai";
import { PRICE_CENTS, REFUND_CENTS } from "./config";
import { addDays, civilToday } from "./domain/dates";
import {
  buildPlan,
  endDateFor,
  rebalancePlan,
  unitsForOutcome,
  weekdaysFor,
  type PlanDay,
} from "./domain/plan";
import { lifecycleFor, paceFor, reviewSummary, type GoalLifecycle, type Pace } from "./domain/progress";
import {
  canApproveRefund,
  refundEligibility,
  refundMerit,
  type PaymentStatus,
  type RefundRequestStatus,
} from "./domain/refund";
import { paymentFulfillment } from "./stripe/idempotency";
import { getDb } from "./db";
import {
  avatars,
  checkIns,
  goals,
  planDays,
  refundRequests,
  users,
  weeklyReviews,
  type CheckIn,
  type Goal,
  type PlanDayRow,
  type RefundRequest,
  type WeeklyReview,
} from "./db/schema";
import { AppError } from "./errors";
import { createId } from "./ids";

const OPEN = ["draft", "pending_payment", "active"] as const;

function toPlanDay(row: PlanDayRow): PlanDay {
  return {
    dayNumber: row.dayNumber,
    date: row.date,
    isRest: row.isRest,
    isReview: row.isReview,
    reviewWeek: row.reviewWeek,
    targetUnits: row.targetUnits,
    unitStart: row.unitStart,
    unitEnd: row.unitEnd,
    title: row.title,
    detail: row.detail,
  };
}

function dayValues(goalId: string, day: PlanDay) {
  return {
    id: createId("day"),
    goalId,
    dayNumber: day.dayNumber,
    date: day.date,
    isRest: day.isRest,
    isReview: day.isReview,
    reviewWeek: day.reviewWeek,
    targetUnits: day.targetUnits,
    unitStart: day.unitStart,
    unitEnd: day.unitEnd,
    title: day.title,
    detail: day.detail,
  };
}

async function persistFuture(goalId: string, days: PlanDay[], fromDate: string) {
  const db = await getDb();
  for (const day of days) {
    if (day.date < fromDate) continue;
    await db
      .update(planDays)
      .set({
        isRest: day.isRest,
        isReview: day.isReview,
        reviewWeek: day.reviewWeek,
        targetUnits: day.targetUnits,
        unitStart: day.unitStart,
        unitEnd: day.unitEnd,
        title: day.title,
        detail: day.detail,
      })
      .where(and(eq(planDays.goalId, goalId), eq(planDays.dayNumber, day.dayNumber)));
  }
}

export async function listGoals(userId: string) {
  const db = await getDb();
  return db.select().from(goals).where(eq(goals.userId, userId)).orderBy(desc(goals.createdAt));
}

export async function refreshGoal(goal: Goal) {
  const today = civilToday(goal.timezone);
  const next = lifecycleFor({
    status: goal.status as GoalLifecycle,
    unitsDone: goal.unitsDone,
    totalUnits: goal.totalUnits,
    today,
    endDate: goal.endDate,
  });
  if (next === goal.status) return goal;
  const db = await getDb();
  await db.update(goals).set({ status: next, updatedAt: new Date() }).where(eq(goals.id, goal.id));
  return { ...goal, status: next };
}

export async function currentGoal(userId: string) {
  const rows = await listGoals(userId);
  const open = rows.find((goal) => OPEN.includes(goal.status as (typeof OPEN)[number]));
  const goal = open ?? rows.find((item) => item.status !== "abandoned") ?? null;
  if (!goal) return null;
  return refreshGoal(goal);
}

export async function requireGoal(userId: string, goalId: string) {
  const db = await getDb();
  const rows = await db
    .select()
    .from(goals)
    .where(and(eq(goals.id, goalId), eq(goals.userId, userId)))
    .limit(1);
  const goal = rows[0];
  if (!goal) throw new AppError("That month isn't on your account.");
  return refreshGoal(goal);
}

export async function planFor(goalId: string) {
  const db = await getDb();
  const rows = await db
    .select()
    .from(planDays)
    .where(eq(planDays.goalId, goalId))
    .orderBy(asc(planDays.dayNumber));
  return rows;
}

export async function checkInsFor(goalId: string) {
  const db = await getDb();
  return db.select().from(checkIns).where(eq(checkIns.goalId, goalId)).orderBy(asc(checkIns.createdAt));
}

export async function reviewsFor(goalId: string) {
  const db = await getDb();
  return db
    .select()
    .from(weeklyReviews)
    .where(eq(weeklyReviews.goalId, goalId))
    .orderBy(asc(weeklyReviews.weekNumber));
}

export async function refundFor(goalId: string) {
  const db = await getDb();
  const rows = await db.select().from(refundRequests).where(eq(refundRequests.goalId, goalId)).limit(1);
  return rows[0] ?? null;
}

export async function saveCourse(
  userId: string,
  input: {
    title: string;
    sourceUrl: string;
    kind: string;
    unitLabel: string;
    totalUnits: number;
    startingUnits: number;
  },
) {
  const existing = await currentGoal(userId);
  if (existing?.status === "active") {
    throw new AppError("Finish or close this month before starting another.");
  }
  const db = await getDb();
  const now = new Date();
  const sourceUrl = input.sourceUrl || null;
  if (existing && (existing.status === "draft" || existing.status === "pending_payment")) {
    await db
      .update(goals)
      .set({
        title: input.title,
        sourceUrl,
        kind: input.kind,
        unitLabel: input.unitLabel,
        totalUnits: input.totalUnits,
        startingUnits: input.startingUnits,
        unitsDone: input.startingUnits,
        status: "draft",
        paymentStatus: "unpaid",
        planIntro: "",
        updatedAt: now,
      })
      .where(eq(goals.id, existing.id));
    await db.delete(planDays).where(eq(planDays.goalId, existing.id));
    return existing.id;
  }
  const id = createId("goal");
  await db.insert(goals).values({
    id,
    userId,
    title: input.title,
    sourceUrl,
    kind: input.kind,
    unitLabel: input.unitLabel,
    totalUnits: input.totalUnits,
    startingUnits: input.startingUnits,
    unitsDone: input.startingUnits,
    minutesPerDay: 25,
    daysPerWeek: 5,
    startDate: civilToday("UTC"),
    endDate: endDateFor(civilToday("UTC")),
    timezone: "UTC",
    status: "draft",
    planIntro: "",
    paymentStatus: "unpaid",
    amountCents: PRICE_CENTS,
    devPayment: false,
    createdAt: now,
    updatedAt: now,
  });
  return id;
}

export async function savePace(
  userId: string,
  input: { minutesPerDay: number; daysPerWeek: number; startDate: string; timezone: string },
) {
  const goal = await currentGoal(userId);
  if (!goal || goal.status !== "draft") throw new AppError("Start with the course or book first.");
  const today = civilToday(input.timezone);
  const latest = addDays(today, 14);
  if (input.startDate < today || input.startDate > latest) {
    throw new AppError("Start today or within the next 14 days.");
  }
  const db = await getDb();
  await db
    .update(goals)
    .set({
      minutesPerDay: input.minutesPerDay,
      daysPerWeek: input.daysPerWeek,
      startDate: input.startDate,
      endDate: endDateFor(input.startDate),
      timezone: input.timezone,
      updatedAt: new Date(),
    })
    .where(eq(goals.id, goal.id));
  await db.update(users).set({ timezone: input.timezone }).where(eq(users.id, userId));
  return goal.id;
}

export async function generateGoalPlan(userId: string) {
  const goal = await currentGoal(userId);
  if (!goal || (goal.status !== "draft" && goal.status !== "pending_payment")) {
    throw new AppError("There's no month waiting for a plan.");
  }
  const days = buildPlan({
    totalUnits: goal.totalUnits,
    startingUnits: goal.startingUnits,
    minutesPerDay: goal.minutesPerDay,
    daysPerWeek: goal.daysPerWeek,
    startDate: goal.startDate,
    unitLabel: goal.unitLabel,
  });
  const intro = await writePlanIntro({
    title: goal.title,
    kind: goal.kind,
    minutesPerDay: goal.minutesPerDay,
    daysPerWeek: goal.daysPerWeek,
    remaining: Math.max(0, goal.totalUnits - goal.startingUnits),
    unitLabel: goal.unitLabel,
  });
  const db = await getDb();
  await db.transaction(async (tx) => {
    await tx.delete(planDays).where(eq(planDays.goalId, goal.id));
    await tx.insert(planDays).values(days.map((day) => dayValues(goal.id, day)));
    await tx
      .update(goals)
      .set({ planIntro: intro, status: "pending_payment", updatedAt: new Date() })
      .where(eq(goals.id, goal.id));
  });
  return { goalId: goal.id, intro, days };
}

export async function fulfillPayment(input: {
  goalId: string;
  userId: string;
  amountCents: number;
  sessionId: string | null;
  paymentIntentId: string | null;
  dev: boolean;
}) {
  const db = await getDb();
  const rows = await db.select().from(goals).where(eq(goals.id, input.goalId)).limit(1);
  const goal = rows[0];
  if (!goal) throw new AppError("We couldn't find that month.");
  const decision = paymentFulfillment({
    goalUserId: goal.userId,
    eventUserId: input.userId,
    goalStatus: goal.status,
    paymentStatus: goal.paymentStatus,
    expectedCents: goal.amountCents,
    paidCents: input.amountCents,
  });
  if (decision === "forbidden") throw new AppError("That payment doesn't belong to this account.");
  if (decision === "already_paid") return goal;
  if (decision === "amount_mismatch") throw new AppError("The payment amount doesn't match the $79 month.");
  if (decision === "bad_status") throw new AppError("This month isn't waiting for payment.");
  await db
    .update(goals)
    .set({
      status: "active",
      paymentStatus: "paid",
      stripeCheckoutSessionId: input.sessionId,
      stripePaymentIntentId: input.paymentIntentId,
      devPayment: input.dev,
      updatedAt: new Date(),
    })
    .where(eq(goals.id, goal.id));
  return { ...goal, status: "active", paymentStatus: "paid" };
}

export async function recordCheckIn(input: {
  userId: string;
  name: string;
  outcome: "done" | "partly" | "missed";
  note: string;
  clientId: string;
}) {
  const goal = await currentGoal(input.userId);
  if (!goal || goal.status !== "active") throw new AppError("Check-in opens once a month is paid and active.");
  const db = await getDb();
  const replay = await db.select().from(checkIns).where(eq(checkIns.clientId, input.clientId)).limit(1);
  if (replay[0]) return { checkIn: replay[0], goal, replay: true as const };
  const today = civilToday(goal.timezone);
  const days = await planFor(goal.id);
  const todayRow = days.find((day) => day.date === today);
  if (!todayRow) throw new AppError("Today isn't on this month's plan.");
  if (todayRow.isRest) throw new AppError("Today is a rest day. There's nothing to check in.");
  const taken = await db.select().from(checkIns).where(eq(checkIns.planDayId, todayRow.id)).limit(1);
  if (taken[0]) throw new AppError("Today's check-in is already saved.");
  const remaining = Math.max(0, goal.totalUnits - goal.unitsDone);
  const applied = unitsForOutcome(input.outcome, todayRow.targetUnits, remaining);
  const unitsDone = goal.unitsDone + applied;
  const reply = await writeCoachReply({
    name: input.name,
    title: goal.title,
    outcome: input.outcome,
    note: input.note,
    unitLabel: goal.unitLabel,
    unitsDone,
    totalUnits: goal.totalUnits,
    dayNumber: todayRow.dayNumber,
    minutesPerDay: goal.minutesPerDay,
  });
  const status = lifecycleFor({
    status: "active",
    unitsDone,
    totalUnits: goal.totalUnits,
    today,
    endDate: goal.endDate,
  });
  const checkIn: CheckIn = {
    id: createId("check"),
    goalId: goal.id,
    userId: input.userId,
    planDayId: todayRow.id,
    outcome: input.outcome,
    unitsApplied: applied,
    note: input.note,
    aiReply: reply,
    clientId: input.clientId,
    createdAt: new Date(),
  };
  await db.insert(checkIns).values(checkIn);
  await db
    .update(goals)
    .set({ unitsDone, status, updatedAt: new Date() })
    .where(eq(goals.id, goal.id));
  const nextDays = rebalancePlan(days.map(toPlanDay), {
    fromDate: addDays(today, 1),
    unitsDone,
    totalUnits: goal.totalUnits,
    minutesPerDay: goal.minutesPerDay,
    weekdays: null,
    unitLabel: goal.unitLabel,
  });
  await persistFuture(goal.id, nextDays, addDays(today, 1));
  return { checkIn, goal: { ...goal, unitsDone, status }, replay: false as const };
}

export async function saveWeeklyReview(input: {
  userId: string;
  week: number;
  decision: "keep" | "adjust";
  minutesPerDay?: number;
  daysPerWeek?: number;
}) {
  const goal = await currentGoal(input.userId);
  if (!goal || (goal.status !== "active" && goal.status !== "finished" && goal.status !== "unfinished")) {
    throw new AppError("A weekly review needs an open month.");
  }
  const days = await planFor(goal.id);
  const marker = days.find((day) => day.reviewWeek === input.week);
  if (!marker) throw new AppError("That week isn't on this plan.");
  const today = civilToday(goal.timezone);
  if (marker.date > today) throw new AppError("This review opens on its scheduled day.");
  const existing = (await reviewsFor(goal.id)).find((review) => review.weekNumber === input.week);
  if (existing) return existing;
  const weekDays = days.filter((day) => day.reviewWeek === input.week || inWeek(day.dayNumber, input.week));
  const expected = weekDays.reduce((sum, day) => sum + day.targetUnits, 0);
  const logs = await checkInsFor(goal.id);
  const weekIds = new Set(weekDays.map((day) => day.id));
  const actual = logs.filter((log) => weekIds.has(log.planDayId)).reduce((sum, log) => sum + log.unitsApplied, 0);
  const pace = paceFor({
    startingUnits: 0,
    unitsDone: actual,
    today: "9999-12-31",
    days: [{ date: "1970-01-01", targetUnits: expected }],
  }).status;
  let minutes = goal.minutesPerDay;
  let perWeek = goal.daysPerWeek;
  if (input.decision === "adjust") {
    if (!input.minutesPerDay || !input.daysPerWeek) {
      throw new AppError("Choose the new minutes and days.");
    }
    minutes = input.minutesPerDay;
    perWeek = input.daysPerWeek;
    const next = rebalancePlan(days.map(toPlanDay), {
      fromDate: addDays(today, 1),
      unitsDone: goal.unitsDone,
      totalUnits: goal.totalUnits,
      minutesPerDay: minutes,
      weekdays: weekdaysFor(perWeek),
      unitLabel: goal.unitLabel,
    });
    await persistFuture(goal.id, next, addDays(today, 1));
    const db = await getDb();
    await db
      .update(goals)
      .set({ minutesPerDay: minutes, daysPerWeek: perWeek, updatedAt: new Date() })
      .where(eq(goals.id, goal.id));
  }
  const summary = reviewSummary({
    title: goal.title,
    week: input.week,
    expected,
    actual,
    pace,
    unitLabel: goal.unitLabel,
  });
  const review: WeeklyReview = {
    id: createId("review"),
    goalId: goal.id,
    weekNumber: input.week,
    summary,
    pace,
    expectedUnits: expected,
    actualUnits: actual,
    decision: input.decision,
    minutesPerDay: minutes,
    daysPerWeek: perWeek,
    createdAt: new Date(),
  };
  const db = await getDb();
  await db.insert(weeklyReviews).values(review);
  return review;
}

function inWeek(dayNumber: number, week: number) {
  const start = (week - 1) * 7 + 1;
  return dayNumber >= start && dayNumber <= start + 6;
}

export function goalFacts(goal: Goal, request: RefundRequest | null) {
  return refundEligibility({
    status: goal.status as GoalLifecycle,
    paymentStatus: goal.paymentStatus as PaymentStatus,
    unitsDone: goal.unitsDone,
    totalUnits: goal.totalUnits,
    existingRequest: (request?.status as RefundRequestStatus | undefined) ?? null,
  });
}

export async function requestRefund(userId: string, note: string) {
  const goal = await currentGoal(userId);
  if (!goal) throw new AppError("There's no month to review.");
  const existing = await refundFor(goal.id);
  const decision = goalFacts(goal, existing);
  if (!decision.eligible) throw new AppError(decision.reason);
  const db = await getDb();
  const now = new Date();
  if (existing) {
    await db
      .update(refundRequests)
      .set({
        status: "pending",
        amountCents: decision.amountCents,
        userNote: note,
        adminNote: "",
        reviewedAt: null,
        reviewedBy: null,
        stripeRefundId: null,
        simulated: false,
      })
      .where(eq(refundRequests.id, existing.id));
  } else {
    await db.insert(refundRequests).values({
      id: createId("refund"),
      goalId: goal.id,
      userId,
      status: "pending",
      amountCents: decision.amountCents,
      userNote: note,
      adminNote: "",
      simulated: false,
      createdAt: now,
    });
  }
  await db
    .update(goals)
    .set({ paymentStatus: "refund_pending", updatedAt: now })
    .where(eq(goals.id, goal.id));
}

export async function adminRefundQueue() {
  const db = await getDb();
  return db
    .select({
      request: refundRequests,
      goal: goals,
      email: users.email,
      name: users.name,
      checkIns: sql<number>`(select count(*) from check_ins where check_ins.goal_id = ${goals.id})`.mapWith(Number),
    })
    .from(refundRequests)
    .innerJoin(goals, eq(goals.id, refundRequests.goalId))
    .innerJoin(users, eq(users.id, refundRequests.userId))
    .orderBy(desc(refundRequests.createdAt));
}

export async function decideRefund(input: {
  requestId: string;
  adminId: string;
  approve: boolean;
  note: string;
}) {
  const db = await getDb();
  const rows = await db.select().from(refundRequests).where(eq(refundRequests.id, input.requestId)).limit(1);
  const request = rows[0];
  if (!request) throw new AppError("That request is gone.");
  const goalRows = await db.select().from(goals).where(eq(goals.id, request.goalId)).limit(1);
  const goal = goalRows[0];
  if (!goal) throw new AppError("The month for that request is gone.");
  const now = new Date();
  if (!input.approve) {
    await db
      .update(refundRequests)
      .set({
        status: "rejected",
        adminNote: input.note || "Not approved.",
        reviewedAt: now,
        reviewedBy: input.adminId,
      })
      .where(eq(refundRequests.id, request.id));
    await db
      .update(goals)
      .set({ paymentStatus: "paid", updatedAt: now })
      .where(eq(goals.id, goal.id));
    return { simulated: false, stripeRefundId: null as string | null };
  }
  const decision = refundMerit({
    status: goal.status as GoalLifecycle,
    paymentStatus: goal.paymentStatus as PaymentStatus,
    unitsDone: goal.unitsDone,
    totalUnits: goal.totalUnits,
  });
  if (!canApproveRefund({ requestStatus: request.status as RefundRequestStatus, eligibility: decision })) {
    throw new AppError("This request can't be approved.");
  }
  let stripeRefundId: string | null = null;
  let simulated = goal.devPayment || !process.env.STRIPE_SECRET_KEY || !goal.stripePaymentIntentId;
  if (!simulated && goal.stripePaymentIntentId) {
    const { getStripe } = await import("./stripe/client");
    const stripe = getStripe();
    const refund = await stripe.refunds.create(
      {
        payment_intent: goal.stripePaymentIntentId,
        amount: REFUND_CENTS,
        metadata: { refundRequestId: request.id, goalId: goal.id },
      },
      { idempotencyKey: `finishline_refund_${request.id}` },
    );
    stripeRefundId = refund.id;
    simulated = false;
  }
  await db
    .update(refundRequests)
    .set({
      status: "approved",
      amountCents: REFUND_CENTS,
      adminNote: input.note,
      stripeRefundId,
      simulated,
      reviewedAt: now,
      reviewedBy: input.adminId,
    })
    .where(eq(refundRequests.id, request.id));
  await db
    .update(goals)
    .set({ paymentStatus: "refunded", updatedAt: now })
    .where(eq(goals.id, goal.id));
  return { simulated, stripeRefundId };
}

export async function shiftGoalToDay(userId: string, dayNumber: number) {
  const goal = await currentGoal(userId);
  if (!goal) throw new AppError("No month to shift.");
  if (dayNumber < 1 || dayNumber > 30) throw new AppError("Day must be between 1 and 30.");
  const today = civilToday(goal.timezone);
  const startDate = addDays(today, -(dayNumber - 1));
  const endDate = endDateFor(startDate);
  const db = await getDb();
  await db.update(goals).set({ startDate, endDate, updatedAt: new Date() }).where(eq(goals.id, goal.id));
  const days = await planFor(goal.id);
  for (const day of days) {
    await db
      .update(planDays)
      .set({ date: addDays(startDate, day.dayNumber - 1) })
      .where(eq(planDays.id, day.id));
  }
  return refreshGoal({ ...goal, startDate, endDate });
}

export async function completeUnits(userId: string) {
  const goal = await currentGoal(userId);
  if (!goal) throw new AppError("No month to complete.");
  const db = await getDb();
  await db
    .update(goals)
    .set({ unitsDone: goal.totalUnits, status: "finished", updatedAt: new Date() })
    .where(eq(goals.id, goal.id));
}

export async function saveAvatar(userId: string, dataUrl: string) {
  if (!dataUrl.startsWith("data:image/")) throw new AppError("Use a PNG, JPG, or WebP image.");
  if (dataUrl.length > 450_000) throw new AppError("Use an image under about 300KB.");
  const db = await getDb();
  await db
    .insert(avatars)
    .values({ userId, dataUrl, updatedAt: new Date() })
    .onConflictDoUpdate({ target: avatars.userId, set: { dataUrl, updatedAt: new Date() } });
}

export async function readAvatar(userId: string) {
  const db = await getDb();
  const rows = await db.select().from(avatars).where(eq(avatars.userId, userId)).limit(1);
  return rows[0]?.dataUrl ?? null;
}

export function dashboardPace(goal: Goal, days: PlanDayRow[]) {
  const today = civilToday(goal.timezone);
  return {
    today,
    ...paceFor({
      startingUnits: goal.startingUnits,
      unitsDone: goal.unitsDone,
      today,
      days,
    }),
  };
}

export type { Pace };
