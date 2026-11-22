import { SubmitButton } from "@/components/submit-button";
import { Wizard } from "@/components/wizard";
import { startCheckoutAction, startDevCheckoutAction } from "@/lib/actions";
import { REFUND_CENTS, devCheckoutEnabled, money, stripeConfigured } from "@/lib/config";
import { currentGoal } from "@/lib/data";
import { shortDate } from "@/lib/present";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ canceled?: string }> }) {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/onboarding");
  if (goal.status === "active") redirect("/today");
  if (goal.status !== "pending_payment") redirect("/onboarding/plan");
  const params = await searchParams;
  const stripe = stripeConfigured();
  const refund = money(REFUND_CENTS);
  const price = money(goal.amountCents);
  const net = money(goal.amountCents - REFUND_CENTS);
  return (
    <Wizard step="Step 4 of 4" title="Checkout." lede={`${price} for 30 days of ${goal.title}. Finish the units you set and you can request ${refund} back.`}>
      {params.canceled || goal.paymentStatus === "failed" ? (
        <p className="banner err" role="status" style={{ marginBottom: 16 }}>
          Your card was declined. You weren&apos;t charged. Try again, or ask your bank.
        </p>
      ) : null}
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0,1.1fr) minmax(0,.9fr)", gap: 18 }} className="checkout-grid">
        <article className="card">
          <div style={{ display: "flex", justifyContent: "space-between", gap: 12 }}>
            <div>
              <div className="h3">FinishLine 30</div>
              <div className="muted" style={{ fontSize: 13 }}>{goal.startDate ? `${shortDate(goal.startDate)} – ${shortDate(goal.endDate)}` : "30 days"}</div>
            </div>
            <div className="h3">{price}</div>
          </div>
          <div className="pill gold" style={{ marginTop: 14 }}>{refund} back when you finish and request it</div>
          <div className="well" style={{ marginTop: 16, padding: 14 }}>
            <div style={{ fontWeight: 700 }}>{goal.title}</div>
            <div className="muted" style={{ fontSize: 13 }}>{goal.totalUnits - goal.startingUnits} {goal.unitLabel} still ahead · {goal.minutesPerDay} min a day</div>
          </div>
          <div style={{ display: "grid", gap: 8, marginTop: 16, fontSize: 14.5 }}>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Today</span><b>{price}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between" }}><span>Refund if you finish</span><b>−{refund}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px dashed var(--line2)", paddingTop: 8 }}><span>Your real cost if you finish</span><b>{net}</b></div>
          </div>
          <p className="dim" style={{ fontSize: 13, marginTop: 12 }}>Don&apos;t finish? We keep the {price}.</p>
        </article>
        <article className="card">
          <div className="h3">Payment</div>
          <p className="muted" style={{ fontSize: 14, marginTop: 8 }}>
            Apple Pay and Google Pay appear inside Stripe Checkout when this browser supports them.
          </p>
          <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
            {stripe ? (
              <form action={startCheckoutAction}>
                <SubmitButton pendingLabel="Opening Stripe…">Pay {price} with Stripe</SubmitButton>
              </form>
            ) : null}
            {devCheckoutEnabled() ? (
              <form action={startDevCheckoutAction}>
                <SubmitButton variant={stripe ? "ghost" : "primary"} pendingLabel="Starting the month…">
                  {stripe ? "Use local test checkout" : `Pay ${price} in test mode`}
                </SubmitButton>
                <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>No card is charged. This environment has no Stripe secret, so payment is simulated and marked as a test payment.</p>
              </form>
            ) : null}
            {!stripe && !devCheckoutEnabled() ? (
              <p className="banner" role="status">Checkout opens soon. Card payment isn’t connected in this environment yet, and nothing is charged.</p>
            ) : null}
          </div>
        </article>
      </div>
    </Wizard>
  );
}
