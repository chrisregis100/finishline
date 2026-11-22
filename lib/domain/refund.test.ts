import assert from "node:assert/strict";
import { test } from "node:test";
import { REFUND_CENTS } from "./plan";
import { canApproveRefund, refundEligibility } from "./refund";

const finished = {
  status: "finished" as const,
  paymentStatus: "paid" as const,
  unitsDone: 48,
  totalUnits: 48,
  existingRequest: null,
};

test("a finished paid month can request $40", () => {
  const decision = refundEligibility(finished);
  assert.equal(decision.eligible, true);
  if (decision.eligible) assert.equal(decision.amountCents, REFUND_CENTS);
});

test("an unfinished month keeps the $79", () => {
  const decision = refundEligibility({
    ...finished,
    status: "unfinished",
    unitsDone: 20,
  });
  assert.equal(decision.eligible, false);
});

test("closing a month early is not refundable", () => {
  const decision = refundEligibility({ ...finished, status: "abandoned" });
  assert.equal(decision.eligible, false);
});

test("unpaid and in-flight requests are not eligible", () => {
  assert.equal(refundEligibility({ ...finished, paymentStatus: "unpaid" }).eligible, false);
  assert.equal(
    refundEligibility({ ...finished, existingRequest: "pending" }).eligible,
    false,
  );
  assert.equal(
    refundEligibility({ ...finished, paymentStatus: "refunded" }).eligible,
    false,
  );
  assert.equal(
    refundEligibility({ ...finished, existingRequest: "rejected" }).eligible,
    true,
  );
});

test("admin can approve only a pending eligible request", () => {
  const eligible = refundEligibility(finished);
  assert.equal(canApproveRefund({ requestStatus: "pending", eligibility: eligible }), true);
  assert.equal(canApproveRefund({ requestStatus: "approved", eligibility: eligible }), false);
  const blocked = refundEligibility({ ...finished, status: "unfinished", unitsDone: 1 });
  assert.equal(canApproveRefund({ requestStatus: "pending", eligibility: blocked }), false);
});
