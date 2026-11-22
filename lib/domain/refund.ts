import { REFUND_CENTS } from "./plan";
import type { GoalLifecycle } from "./progress";

export type PaymentStatus =
  | "unpaid"
  | "paid"
  | "refund_pending"
  | "refunded"
  | "failed";

export type RefundRequestStatus = "pending" | "approved" | "rejected";

export interface RefundFacts {
  status: GoalLifecycle;
  paymentStatus: PaymentStatus;
  unitsDone: number;
  totalUnits: number;
  existingRequest: RefundRequestStatus | null;
}

export type RefundDecision =
  | { eligible: true; amountCents: number }
  | { eligible: false; reason: string };

export function refundEligibility(facts: RefundFacts): RefundDecision {
  if (facts.status === "abandoned") {
    return {
      eligible: false,
      reason:
        "This month was closed before it finished. The $79 is not refunded.",
    };
  }
  if (facts.paymentStatus === "refunded" || facts.paymentStatus === "refund_pending") {
    return {
      eligible: false,
      reason: "The $40 for this month has already been requested.",
    };
  }
  if (facts.paymentStatus !== "paid") {
    return {
      eligible: false,
      reason: "This month hasn't been paid, so there is nothing to return.",
    };
  }
  if (facts.existingRequest === "pending" || facts.existingRequest === "approved") {
    return {
      eligible: false,
      reason: "A refund request for this month is already open.",
    };
  }
  if (facts.unitsDone < facts.totalUnits || facts.status === "unfinished") {
    return {
      eligible: false,
      reason: "The units you set aren't finished, so the $79 stays.",
    };
  }
  if (facts.status !== "finished") {
    return {
      eligible: false,
      reason: "The finish line isn't here yet.",
    };
  }
  return { eligible: true, amountCents: REFUND_CENTS };
}

export function refundMerit(facts: Omit<RefundFacts, "existingRequest">): RefundDecision {
  const paymentStatus = facts.paymentStatus === "refund_pending" ? "paid" : facts.paymentStatus;
  return refundEligibility({ ...facts, paymentStatus, existingRequest: null });
}

export function canApproveRefund(input: {
  requestStatus: RefundRequestStatus;
  eligibility: RefundDecision;
}) {
  return input.requestStatus === "pending" && input.eligibility.eligible;
}
