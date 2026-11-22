import assert from "node:assert/strict";
import test from "node:test";
import { addDays } from "./dates";
import { endDateFor, taskTitle } from "./plan";
import { paceFor } from "./progress";
import { consistencyFor, monthEnd } from "./snapshot";

test("checked and missed check-ins add up to the closed work days", () => {
  const days = Array.from({ length: 12 }, (_, index) => ({
    id: `d${index + 1}`,
    dayNumber: index + 1,
    date: addDays("2026-11-11", index),
    isRest: false,
  }));
  const checked = new Set(days.slice(0, 11).map((day) => day.id));
  const facts = consistencyFor(days, checked, "2026-11-22");
  assert.equal(facts.closed, 11);
  assert.equal(facts.checked, 11);
  assert.equal(facts.missed, 0);
  assert.equal(facts.checked + facts.missed, facts.closed);
});

test("a day-12 month uses one end date and an on-pace unit count", () => {
  const today = "2026-11-22";
  const start = addDays(today, -11);
  const end = monthEnd(start);
  assert.equal(end, endDateFor(start));
  assert.equal(end, "2026-12-10");
  const targets = [2, 2, 2, 2, 2, 2, 2, 2, 1, 1, 1, 1];
  let cursor = 0;
  const days = targets.map((target, index) => {
    const unitStart = cursor + 1;
    cursor += target;
    return {
      date: addDays(start, index),
      targetUnits: target,
      title: taskTitle("lessons", unitStart, cursor),
    };
  });
  assert.equal(days[10]?.title, "Lesson 19");
  assert.equal(days[11]?.title, "Lesson 20");
  const unitsDone = targets.slice(0, 11).reduce((sum, value) => sum + value, 0);
  assert.equal(unitsDone, 19);
  const pace = paceFor({ startingUnits: 0, unitsDone, today, days });
  assert.equal(pace.status, "on");
  assert.equal(pace.expected, 20);
});
