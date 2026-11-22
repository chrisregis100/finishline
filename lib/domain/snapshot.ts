import { endDateFor, type PlanDay } from "./plan";
import { paceFor, type Pace } from "./progress";

export interface Consistency {
  checked: number;
  closed: number;
  missed: number;
}

/** Closed work days are the ones before today. Checked + missed always equals closed. */
export function consistencyFor(
  days: Array<Pick<PlanDay, "date" | "isRest" | "dayNumber"> & { id: string }>,
  checkedIds: Set<string>,
  today: string,
): Consistency & { missedDayNumbers: number[] } {
  const closed = days.filter((day) => !day.isRest && day.date < today);
  const missedDays = closed.filter((day) => !checkedIds.has(day.id));
  const checked = closed.length - missedDays.length;
  return {
    checked,
    closed: closed.length,
    missed: missedDays.length,
    missedDayNumbers: missedDays.map((day) => day.dayNumber),
  };
}

export function monthEnd(startDate: string) {
  return endDateFor(startDate);
}

export function paceFacts(input: {
  startingUnits: number;
  unitsDone: number;
  today: string;
  endDate: string;
  days: Pick<PlanDay, "date" | "targetUnits">[];
}) {
  const pace = paceFor(input);
  return { ...pace, endDate: input.endDate, status: pace.status satisfies Pace };
}
