import type { PlanDay } from "./plan";

export type Pace = "ahead" | "on" | "behind";

export function paceFor(input: {
  startingUnits: number;
  unitsDone: number;
  today: string;
  days: Pick<PlanDay, "date" | "targetUnits">[];
}) {
  const expectedAdded = input.days
    .filter((day) => day.date <= input.today)
    .reduce((sum, day) => sum + day.targetUnits, 0);
  const expected = input.startingUnits + expectedAdded;
  const delta = input.unitsDone - expected;
  const status: Pace = delta >= 2 ? "ahead" : delta <= -2 ? "behind" : "on";
  return { expected, actual: input.unitsDone, status };
}

export type GoalLifecycle =
  | "draft"
  | "pending_payment"
  | "active"
  | "finished"
  | "unfinished"
  | "abandoned";

export function lifecycleFor(input: {
  status: GoalLifecycle;
  unitsDone: number;
  totalUnits: number;
  today: string;
  endDate: string;
}): GoalLifecycle {
  if (input.status !== "active") return input.status;
  if (input.unitsDone >= input.totalUnits) return "finished";
  if (input.today > input.endDate) return "unfinished";
  return "active";
}

export function reviewSummary(input: {
  title: string;
  week: number;
  expected: number;
  actual: number;
  pace: Pace;
  unitLabel: string;
}) {
  const paceLine =
    input.pace === "ahead"
      ? "You're ahead of the plan."
      : input.pace === "behind"
        ? "You're behind the plan. The remaining days can absorb it."
        : "You're on the pace you set.";
  return `Week ${input.week} of ${input.title}: ${input.actual} ${input.unitLabel} done against ${input.expected} expected by today. ${paceLine}`;
}
