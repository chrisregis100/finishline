import { RefundForm } from "@/components/review-form";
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
    <main id="content" className="main" style={{ display: "grid", justifyItems: "center" }}>
      <h1 className="h1">Request the refund.</h1>
      {query.requested ? <p role="status" style={{ marginTop: 12, fontWeight: 700, color: "var(--ok)" }}>Request received. We&apos;ll review the month before anything is sent.</p> : null}
      <article className="card" style={{ marginTop: 18, width: "min(460px, 100%)" }}>
        {request ? (
          <>
            <p style={{ fontWeight: 700, textTransform: "capitalize" }}>{request.status}</p>
            <p className="muted" style={{ marginTop: 8 }}>{request.status === "approved" ? `${money(request.amountCents)} approved${request.simulated ? ". Stripe wasn't used — this was a test payment, so the refund is recorded, not sent to a card." : " and sent to the original payment method."}` : request.status === "rejected" ? request.adminNote || "Not approved." : "Waiting for review."}</p>
            {request.status === "rejected" && decision.eligible ? <p style={{ marginTop: 8 }}>You can send the request again.</p> : null}
          </>
        ) : null}
        {decision.eligible ? (
          <RefundForm amount={money(decision.amountCents)} />
        ) : request?.status === "pending" || request?.status === "approved" ? null : (
          <p className="muted">{decision.reason}</p>
        )}
      </article>
    </main>
  );
}
