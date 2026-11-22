import { hashPassword } from "better-auth/crypto";
import { eq } from "drizzle-orm";
import { getDb } from "./db";
import { accounts, checkIns, goals, planDays, users, weeklyReviews } from "./db/schema";
import { addDays, civilToday } from "./domain/dates";
import { endDateFor, taskTitle } from "./domain/plan";
import { createId } from "./ids";

const DEMO_EMAIL = "alex@finishline.test";
const DEMO_PASSWORD = "password123";

function targetFor(dayNumber: number) {
  if (dayNumber <= 8) return 2;
  if (dayNumber <= 12) return 1;
  if (dayNumber <= 22) return 2;
  return 1;
}

function reviewWeek(dayNumber: number) {
  if (dayNumber === 7) return 1;
  if (dayNumber === 14) return 2;
  if (dayNumber === 21) return 3;
  if (dayNumber === 28) return 4;
  return null;
}

async function alignDemo(userId: string) {
  const db = await getDb();
  const today = civilToday("UTC");
  const startDate = addDays(today, -11);
  const endDate = endDateFor(startDate);
  const [goal] = await db.select().from(goals).where(eq(goals.userId, userId)).limit(1);
  if (!goal || goal.status !== "active") return;
  await ensureWeekOne(goal.id);
  if (goal.startDate === startDate && goal.endDate === endDate) return;
  await db.update(goals).set({ startDate, endDate, timezone: "UTC", updatedAt: new Date() }).where(eq(goals.id, goal.id));
  const days = await db.select().from(planDays).where(eq(planDays.goalId, goal.id));
  for (const day of days) {
    await db.update(planDays).set({ date: addDays(startDate, day.dayNumber - 1) }).where(eq(planDays.id, day.id));
  }
}

async function createDemo() {
  const db = await getDb();
  const existing = await db.select().from(users).where(eq(users.email, DEMO_EMAIL)).limit(1);
  if (existing[0]) {
    await alignDemo(existing[0].id);
    return;
  }
  const userId = createId("user");
  const now = new Date();
  await db.insert(users).values({
    id: userId,
    name: "Alex Morgan",
    email: DEMO_EMAIL,
    emailVerified: true,
    role: "user",
    timezone: "UTC",
    createdAt: now,
    updatedAt: now,
  });
  await db.insert(accounts).values({
    id: createId("acc"),
    accountId: userId,
    providerId: "credential",
    userId,
    password: await hashPassword(DEMO_PASSWORD),
    createdAt: now,
    updatedAt: now,
  });
  const today = civilToday("UTC");
  const startDate = addDays(today, -11);
  const endDate = endDateFor(startDate);
  const goalId = createId("goal");
  await db.insert(goals).values({
    id: goalId,
    userId,
    title: "Intro to UX Design",
    sourceUrl: null,
    kind: "course",
    unitLabel: "lessons",
    totalUnits: 48,
    startingUnits: 0,
    unitsDone: 19,
    minutesPerDay: 25,
    daysPerWeek: 7,
    startDate,
    endDate,
    timezone: "UTC",
    status: "active",
    planIntro: "Eleven check-ins in. Lesson 20 is today's block. The finish line is the last day of this month.",
    paymentStatus: "paid",
    amountCents: 7900,
    devPayment: true,
    createdAt: now,
    updatedAt: now,
  });
  let cursor = 0;
  const dayRows = Array.from({ length: 30 }, (_, index) => {
    const dayNumber = index + 1;
    const target = targetFor(dayNumber);
    const unitStart = cursor + 1;
    const unitEnd = cursor + target;
    cursor = unitEnd;
    const week = reviewWeek(dayNumber);
    return {
      id: createId("day"),
      goalId,
      dayNumber,
      date: addDays(startDate, index),
      isRest: false,
      isReview: week !== null,
      reviewWeek: week,
      targetUnits: target,
      unitStart,
      unitEnd,
      title: taskTitle("lessons", unitStart, unitEnd),
      detail: `${target === 1 ? "One lesson" : `${target} lessons`}, then a two-minute check-in.`,
    };
  });
  await db.insert(planDays).values(dayRows);
  await ensureWeekOne(goalId);
  await db.insert(checkIns).values(
    dayRows.slice(0, 11).map((day) => ({
      id: createId("chk"),
      goalId,
      userId,
      planDayId: day.id,
      outcome: "done",
      unitsApplied: day.targetUnits,
      note: "",
      aiReply: "Logged.",
      clientId: createId("client"),
      createdAt: now,
    })),
  );
}

async function ensureWeekOne(goalId: string) {
  const db = await getDb();
  const existing = await db.select().from(weeklyReviews).where(eq(weeklyReviews.goalId, goalId));
  if (existing.some((row) => row.weekNumber === 1)) return;
  await db.insert(weeklyReviews).values({
    id: createId("rev"),
    goalId,
    weekNumber: 1,
    summary: "Seven days, fourteen lessons, every check-in in.",
    pace: "on",
    expectedUnits: 14,
    actualUnits: 14,
    decision: "keep",
    minutesPerDay: 25,
    daysPerWeek: 7,
    createdAt: new Date(),
  });
}

const globalForSeed = globalThis as unknown as { finishlineDemo?: Promise<void> };

export function ensureDemo() {
  if (process.env.SEED_DEMO === "0" || process.env.NODE_ENV === "production") return Promise.resolve();
  globalForSeed.finishlineDemo ??= createDemo().catch((error) => {
    globalForSeed.finishlineDemo = undefined;
    console.error("Demo seed failed", error);
  });
  return globalForSeed.finishlineDemo;
}
