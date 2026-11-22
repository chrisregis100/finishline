import assert from "node:assert/strict";
import { test } from "node:test";
import { eventClaim, paymentFulfillment } from "./idempotency";

test("stripe events are claimed once and failed events can retry", () => {
  assert.equal(eventClaim(null), "claim");
  assert.equal(eventClaim({ status: "completed" }), "skip");
  assert.equal(eventClaim({ status: "processing" }), "skip");
  assert.equal(eventClaim({ status: "failed" }), "retry");
});

test("a checkout is fulfilled only for the owner, the price, and an unpaid plan", () => {
  const base = {
    goalUserId: "user_1",
    eventUserId: "user_1",
    goalStatus: "pending_payment",
    paymentStatus: "unpaid",
    expectedCents: 7900,
    paidCents: 7900,
  };
  assert.equal(paymentFulfillment(base), "ok");
  assert.equal(paymentFulfillment({ ...base, eventUserId: "other" }), "forbidden");
  assert.equal(paymentFulfillment({ ...base, paidCents: 100 }), "amount_mismatch");
  assert.equal(paymentFulfillment({ ...base, paymentStatus: "paid" }), "already_paid");
  assert.equal(paymentFulfillment({ ...base, goalStatus: "draft" }), "bad_status");
});
