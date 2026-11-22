import { RefundForm } from "@/components/review-form";
import { Card, Mono } from "@/components/ui";
import { money } from "@/lib/config";
import { currentGoal, goalFacts, refundFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function RefundPage({ searchParams }: { searchParams: Promise<{ requested?: string }> }) {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/today");
  const request = await refundFor(goal.id);
  const decision = goalFacts(goal, request);
  const query = await searchParams;
  return (
    <main id="content" className="grid gap-4">
      <Mono>The $40</Mono>
      <h1 className="font-display text-4xl font-semibold">Request the refund</h1>
      {query.requested ? <p className="text-sm font-semibold text-ok" role="status">Request received. We&apos;ll review the month before anything is sent.</p> : null}
      {request ? (
        <Card>
          <p className="font-semibold capitalize">{request.status}</p>
          <p className="mt-2 text-muted">{request.status === "approved" ? `${money(request.amountCents)} approved${request.simulated ? ". Stripe wasn't used — this was a test payment, so the refund is recorded, not sent to a card." : " and sent to the original payment method."}` : request.status === "rejected" ? request.adminNote || "Not approved." : "Waiting for review."}</p>
          {request.status === "rejected" && decision.eligible ? <p className="mt-2 text-sm">You can send the request again.</p> : null}
        </Card>
      ) : null}
      {decision.eligible ? (
        <RefundForm amount={money(decision.amountCents)} />
      ) : request?.status === "pending" || request?.status === "approved" ? null : (
        <p className="text-muted">{decision.reason}</p>
      )}
    </main>
  );
}
