import { fulfillPayment } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { getStripe } from "@/lib/stripe/client";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function CheckoutSuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const user = await requireUser();
  const params = await searchParams;
  if (!params.session_id) redirect("/onboarding/checkout");
  const session = await getStripe().checkout.sessions.retrieve(params.session_id);
  if (session.metadata?.userId !== user.id) redirect("/onboarding/checkout");
  if (session.payment_status !== "paid" || !session.metadata.goalId) {
    redirect("/onboarding/checkout?canceled=1");
  }
  const paymentIntentId = typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
  await fulfillPayment({
    goalId: session.metadata.goalId,
    userId: user.id,
    amountCents: session.amount_total ?? 0,
    sessionId: session.id,
    paymentIntentId,
    dev: false,
  });
  redirect("/today");
}
