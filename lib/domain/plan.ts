import { addDays, weekday } from "./dates";

export const PLAN_DAYS = 30;
export const PRICE_CENTS = 7900;
export const REFUND_CENTS = 4000;

export interface PlanDay {
  dayNumber: number;
  date: string;
  isRest: boolean;
  isReview: boolean;
  reviewWeek: number | null;
  targetUnits: number;
  unitStart: number | null;
  unitEnd: number | null;
  title: string;
  detail: string;
}

export interface PlanInput {
  totalUnits: number;
  startingUnits: number;
  minutesPerDay: number;
  daysPerWeek: number;
  startDate: string;
  unitLabel: string;
}

export function weekdaysFor(daysPerWeek: number) {
  const patterns: Record<number, number[]> = {
    3: [1, 3, 5],
    4: [1, 2, 4, 5],
    5: [1, 2, 3, 4, 5],
    6: [1, 2, 3, 4, 5, 6],
    7: [0, 1, 2, 3, 4, 5, 6],
  };
  return patterns[daysPerWeek] ?? patterns[5];
}

export function endDateFor(startDate: string) {
  return addDays(startDate, PLAN_DAYS - 1);
}

export function taskTitle(unitLabel: string, start: number, end: number) {
  const plural = unitLabel.trim() || "units";
  const singular = plural.endsWith("s") ? plural.slice(0, -1) : plural;
  const word = start === end ? singular : plural;
  const label = word.charAt(0).toUpperCase() + word.slice(1);
  return start === end ? `${label} ${start}` : `${label} ${start}–${end}`;
}

function detailFor(day: Pick<PlanDay, "dayNumber" | "isReview">, minutes: number) {
  const review = day.isReview ? " Weekly review opens with this day." : "";
  const finish = day.dayNumber === PLAN_DAYS ? " This is the finish line." : "";
  return `${minutes} minutes, then a two-minute check-in.${review}${finish}`;
}

function markReviews(days: PlanDay[]) {
  const windows = [
    [1, 7, 1],
    [8, 14, 2],
    [15, 21, 3],
    [22, 28, 4],
  ] as const;
  for (const [start, end, week] of windows) {
    const active = days.filter(
      (day) => day.dayNumber >= start && day.dayNumber <= end && !day.isRest,
    );
    const pick = active.at(-1) ?? days.find((day) => day.dayNumber === end);
    if (!pick) continue;
    pick.isReview = true;
    pick.reviewWeek = week;
  }
}

export function rebalancePlan(
  days: PlanDay[],
  options: {
    fromDate: string;
    unitsDone: number;
    totalUnits: number;
    minutesPerDay: number;
    weekdays: number[] | null;
    unitLabel: string;
  },
) {
  const next = days.map((day) => ({ ...day }));
  if (options.weekdays) {
    const active = new Set(options.weekdays);
    for (const day of next) {
      if (day.date < options.fromDate) continue;
      day.isRest = !active.has(weekday(day.date));
    }
  }

  const remaining = Math.max(0, options.totalUnits - options.unitsDone);
  let slots = next.filter((day) => day.date >= options.fromDate && !day.isRest);
  if (slots.length === 0 && remaining > 0) {
    const last = next.filter((day) => day.date >= options.fromDate).at(-1);
    if (last) {
      last.isRest = false;
      slots = [last];
    }
  }

  const base = slots.length === 0 ? 0 : Math.floor(remaining / slots.length);
  let extra = slots.length === 0 ? 0 : remaining % slots.length;
  const allocation = new Map<number, number>();
  for (const day of slots) {
    const target = base + (extra > 0 ? 1 : 0);
    if (extra > 0) extra -= 1;
    allocation.set(day.dayNumber, target);
  }

  let cursor = options.unitsDone;
  for (const day of next) {
    if (day.date < options.fromDate) continue;
    if (day.isRest) {
      day.targetUnits = 0;
      day.unitStart = null;
      day.unitEnd = null;
      day.title = "Rest day";
      day.detail = day.isReview
        ? "No assignment. Weekly review is ready when you are."
        : "No assignment. The plan holds your place.";
      continue;
    }
    const target = allocation.get(day.dayNumber) ?? 0;
    day.targetUnits = target;
    if (target === 0) {
      day.unitStart = null;
      day.unitEnd = null;
      day.title = "Nothing left on the list";
      day.detail =
        "You've covered the units you set. Mark the month finished when the work is done.";
      continue;
    }
    day.unitStart = cursor + 1;
    day.unitEnd = cursor + target;
    cursor += target;
    day.title = taskTitle(options.unitLabel, day.unitStart, day.unitEnd);
    day.detail = detailFor(day, options.minutesPerDay);
  }
  return next;
}

export function buildPlan(input: PlanInput) {
  const weekdays = weekdaysFor(input.daysPerWeek);
  const active = new Set(weekdays);
  const days: PlanDay[] = Array.from({ length: PLAN_DAYS }, (_, index) => {
    const date = addDays(input.startDate, index);
    return {
      dayNumber: index + 1,
      date,
      isRest: !active.has(weekday(date)),
      isReview: false,
      reviewWeek: null,
      targetUnits: 0,
      unitStart: null,
      unitEnd: null,
      title: "",
      detail: "",
    };
  });
  markReviews(days);
  return rebalancePlan(days, {
    fromDate: input.startDate,
    unitsDone: input.startingUnits,
    totalUnits: input.totalUnits,
    minutesPerDay: input.minutesPerDay,
    weekdays: null,
    unitLabel: input.unitLabel,
  });
}

export function unitsForOutcome(
  outcome: "done" | "partly" | "missed",
  target: number,
  remaining: number,
) {
  if (remaining <= 0 || target <= 0 || outcome === "missed") return 0;
  if (outcome === "done") return Math.min(target, remaining);
  if (target === 1) return 0;
  return Math.min(Math.ceil(target / 2), remaining);
}
