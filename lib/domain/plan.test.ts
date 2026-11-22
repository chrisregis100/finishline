import assert from "node:assert/strict";
import { test } from "node:test";
import { weekday } from "./dates";
import { buildPlan, rebalancePlan, unitsForOutcome, weekdaysFor } from "./plan";
import { lifecycleFor, paceFor } from "./progress";

const base = {
  totalUnits: 48,
  startingUnits: 0,
  minutesPerDay: 25,
  daysPerWeek: 5,
  startDate: "2026-11-23",
  unitLabel: "lessons",
};

test("a month is 30 dated days and the units add up", () => {
  const days = buildPlan(base);
  assert.equal(days.length, 30);
  assert.equal(days[0]?.date, "2026-11-23");
  assert.equal(days[29]?.date, "2026-12-22");
  const sum = days.reduce((total, day) => total + day.targetUnits, 0);
  assert.equal(sum, 48);
  const work = days.filter((day) => !day.isRest);
  assert.ok(work.every((day) => day.targetUnits >= 1));
  assert.ok(work.every((day) => (day.unitEnd ?? 0) >= (day.unitStart ?? 0)));
});

test("rest days follow the weekday pattern", () => {
  const days = buildPlan({ ...base, daysPerWeek: 3 });
  const active = new Set(weekdaysFor(3));
  for (const day of days) {
    assert.equal(day.isRest, !active.has(weekday(day.date)));
  }
});

test("each of the first four weeks has one review", () => {
  const days = buildPlan(base);
  const weeks = days.filter((day) => day.isReview).map((day) => day.reviewWeek);
  assert.deepEqual(weeks, [1, 2, 3, 4]);
  assert.ok(days.filter((day) => day.isReview).every((day) => !day.isRest));
});

test("rebalance leaves the past alone and redistributes what is left", () => {
  const days = buildPlan(base);
  const from = days[5]?.date ?? "2026-11-28";
  const next = rebalancePlan(days, {
    fromDate: from,
    unitsDone: 4,
    totalUnits: 48,
    minutesPerDay: 40,
    weekdays: weekdaysFor(4),
    unitLabel: "lessons",
  });
  assert.deepEqual(
    next.filter((day) => day.date < from).map((day) => day.targetUnits),
    days.filter((day) => day.date < from).map((day) => day.targetUnits),
  );
  const future = next.filter((day) => day.date >= from);
  const futureUnits = future.reduce((total, day) => total + day.targetUnits, 0);
  assert.equal(futureUnits, 44);
  assert.ok(future.filter((day) => !day.isRest).every((day) => day.detail.includes("40 minutes")));
});

test("partly and missed outcomes move a predictable number of units", () => {
  assert.equal(unitsForOutcome("done", 3, 10), 3);
  assert.equal(unitsForOutcome("partly", 3, 10), 2);
  assert.equal(unitsForOutcome("partly", 1, 10), 0);
  assert.equal(unitsForOutcome("missed", 3, 10), 0);
  assert.equal(unitsForOutcome("done", 5, 2), 2);
});

test("pace and the month lifecycle follow the dates and units", () => {
  const days = buildPlan(base);
  const today = days[4]?.date ?? base.startDate;
  const expected = days
    .filter((day) => day.date <= today)
    .reduce((sum, day) => sum + day.targetUnits, 0);
  const on = paceFor({ startingUnits: 0, unitsDone: expected, today, days });
  assert.equal(on.status, "on");
  const behind = paceFor({
    startingUnits: 0,
    unitsDone: Math.max(0, expected - 3),
    today,
    days,
  });
  assert.equal(behind.status, "behind");
  assert.equal(
    lifecycleFor({
      status: "active",
      unitsDone: 48,
      totalUnits: 48,
      today: base.startDate,
      endDate: "2026-12-22",
    }),
    "finished",
  );
  assert.equal(
    lifecycleFor({
      status: "active",
      unitsDone: 10,
      totalUnits: 48,
      today: "2026-12-23",
      endDate: "2026-12-22",
    }),
    "unfinished",
  );
  assert.equal(
    lifecycleFor({
      status: "abandoned",
      unitsDone: 48,
      totalUnits: 48,
      today: "2026-12-23",
      endDate: "2026-12-22",
    }),
    "abandoned",
  );
});
