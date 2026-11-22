import { cache } from "react";
import { checkInsFor, currentGoal, planFor, reviewsFor } from "./data";
import type { Goal, PlanDayRow } from "./db/schema";
import { civilToday } from "./domain/dates";
import { consistencyFor, monthEnd } from "./domain/snapshot";
import { paceFor } from "./domain/progress";

export interface MonthView {
  goal: Goal;
  days: PlanDayRow[];
  today: string;
  dayNumber: number;
  endDate: string;
  todayRow: PlanDayRow | undefined;
  checkedToday: boolean;
  paceStatus: "ahead" | "on" | "behind";
  consistency: { checked: number; closed: number; missed: number };
  missedDayNumbers: number[];
  recent: PlanDayRow[];
  checkedIds: Set<string>;
  daysLeft: number;
  dueReviewWeek: number | null;
  nextReviewDate: string | null;
}

function dayNumberFor(today: string, start: string, end: string, todayRow: PlanDayRow | undefined) {
  if (todayRow) return todayRow.dayNumber;
  if (today > end) return 30;
  if (today < start) return 1;
  return 1;
}

export const loadMonth = cache(async (userId: string): Promise<MonthView | null> => {
  const goal = await currentGoal(userId);
  if (!goal || goal.status === "draft" || goal.status === "pending_payment" || goal.status === "abandoned") {
    return null;
  }
  const today = civilToday(goal.timezone);
  const days = await planFor(goal.id);
  const logs = await checkInsFor(goal.id);
  const reviews = await reviewsFor(goal.id);
  const checkedIds = new Set(logs.map((log) => log.planDayId));
  const endDate = monthEnd(goal.startDate);
  const todayRow = days.find((day) => day.date === today);
  const consistency = consistencyFor(days, checkedIds, today);
  const pace = paceFor({
    startingUnits: goal.startingUnits,
    unitsDone: goal.unitsDone,
    today,
    days,
  });
  const due = days.find(
    (day) => day.isReview && day.date <= today && !reviews.some((review) => review.weekNumber === day.reviewWeek),
  );
  const next = days.find((day) => day.isReview && day.date >= today);
  const startMs = new Date(`${today}T12:00:00Z`).getTime();
  const endMs = new Date(`${endDate}T12:00:00Z`).getTime();
  const daysLeft = goal.status === "finished" ? 0 : Math.max(0, Math.round((endMs - startMs) / 86_400_000));
  const recent = days.filter((day) => !day.isRest && day.date <= today).slice(-11);
  return {
    goal,
    days,
    today,
    dayNumber: dayNumberFor(today, goal.startDate, endDate, todayRow),
    endDate,
    todayRow,
    checkedToday: todayRow ? checkedIds.has(todayRow.id) : false,
    paceStatus: pace.status,
    consistency: {
      checked: consistency.checked,
      closed: consistency.closed,
      missed: consistency.missed,
    },
    missedDayNumbers: consistency.missedDayNumbers,
    recent,
    checkedIds,
    daysLeft,
    dueReviewWeek: due?.reviewWeek ?? null,
    nextReviewDate: next?.date ?? null,
  };
});
