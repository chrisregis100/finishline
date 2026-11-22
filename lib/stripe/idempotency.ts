export type StripeEventStatus = "processing" | "completed" | "failed";

export function eventClaim(existing: { status: StripeEventStatus } | null) {
  if (!existing) return "claim" as const;
  if (existing.status === "completed") return "skip" as const;
  if (existing.status === "failed") return "retry" as const;
  return "skip" as const;
}

export function paymentFulfillment(input: {
  goalUserId: string;
  eventUserId: string;
  goalStatus: string;
  paymentStatus: string;
  expectedCents: number;
  paidCents: number;
}) {
  if (input.goalUserId !== input.eventUserId) return "forbidden" as const;
  if (input.paymentStatus === "paid" || input.paymentStatus === "refunded") {
    return "already_paid" as const;
  }
  if (input.paidCents !== input.expectedCents) return "amount_mismatch" as const;
  if (input.goalStatus !== "pending_payment") return "bad_status" as const;
  return "ok" as const;
}
