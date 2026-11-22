import { Wizard } from "@/components/wizard";
import { startCheckoutAction, startDevCheckoutAction } from "@/lib/actions";
import { REFUND_CENTS, devCheckoutEnabled, money, stripeConfigured } from "@/lib/config";
import { currentGoal } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";
import { SubmitButton } from "@/components/submit-button";

export const dynamic = "force-dynamic";

export default async function CheckoutPage({ searchParams }: { searchParams: Promise<{ canceled?: string }> }) {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/onboarding");
  if (goal.status === "active") redirect("/today");
  if (goal.status !== "pending_payment") redirect("/onboarding/plan");
  const params = await searchParams;
  const stripe = stripeConfigured();
  return (
    <Wizard step="Step 4 of 4" title="Pay for the month" lede={`${money(goal.amountCents)} for 30 days of ${goal.title}. If you finish the units you set, you can request ${money(REFUND_CENTS)} back.`}>
      {params.canceled || goal.paymentStatus === "failed" ? (
        <p className="mb-4 rounded-2xl bg-[#FFF1F1] px-4 py-3 text-sm text-danger" role="status">
          The payment didn&apos;t go through. You can try again. Nothing was started.
        </p>
      ) : null}
      <div className="rounded-[22px] border border-line bg-white p-5">
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">Order</p>
        <p className="mt-2 font-display text-3xl font-semibold">{money(goal.amountCents)}</p>
        <ul className="mt-3 grid gap-1 text-sm text-muted">
          <li>Personalized 30-day plan</li>
          <li>Daily check-ins, about two minutes</li>
          <li>Four weekly reviews</li>
          <li>Apple Pay and Google Pay appear on the Stripe page when your browser supports them</li>
        </ul>
      </div>
      <div className="mt-4 grid gap-3">
        {stripe ? (
          <form action={startCheckoutAction}>
            <SubmitButton pendingLabel="Opening Stripe…">Pay {money(goal.amountCents)} with Stripe</SubmitButton>
          </form>
        ) : null}
        {devCheckoutEnabled() ? (
          <form action={startDevCheckoutAction}>
            <SubmitButton variant={stripe ? "ghost" : "primary"} pendingLabel="Starting the month…">
              {stripe ? "Use local test checkout" : `Pay ${money(goal.amountCents)} in test mode`}
            </SubmitButton>
            <p className="mt-2 text-sm text-muted">No card is charged. This environment has no Stripe secret, so payment is simulated and marked as a test payment.</p>
          </form>
        ) : null}
      </div>
    </Wizard>
  );
}
