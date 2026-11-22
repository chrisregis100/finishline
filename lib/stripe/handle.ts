import { eq } from "drizzle-orm";
import type Stripe from "stripe";
import { fulfillPayment } from "../data";
import { getDb } from "../db";
import { goals, stripeEvents } from "../db/schema";
import { eventClaim, type StripeEventStatus } from "./idempotency";

export async function handleStripeEvent(event: Stripe.Event) {
  const db = await getDb();
  const now = new Date();
  const inserted = await db
    .insert(stripeEvents)
    .values({
      id: event.id,
      type: event.type,
      status: "processing",
      createdAt: now,
      updatedAt: now,
    })
    .onConflictDoNothing()
    .returning();
  if (inserted.length === 0) {
    const existing = await db.select().from(stripeEvents).where(eq(stripeEvents.id, event.id)).limit(1);
    const claim = eventClaim(
      existing[0] ? { status: existing[0].status as StripeEventStatus } : null,
    );
    if (claim !== "retry") return { duplicate: true };
    await db
      .update(stripeEvents)
      .set({ status: "processing", error: null, updatedAt: now })
      .where(eq(stripeEvents.id, event.id));
  }
  try {
    await dispatch(event);
    await db
      .update(stripeEvents)
      .set({ status: "completed", updatedAt: new Date() })
      .where(eq(stripeEvents.id, event.id));
    return { duplicate: false };
  } catch (error) {
    const message = error instanceof Error ? error.message : "Webhook failed";
    await db
      .update(stripeEvents)
      .set({ status: "failed", error: message, updatedAt: new Date() })
      .where(eq(stripeEvents.id, event.id));
    throw error;
  }
}

async function dispatch(event: Stripe.Event) {
  if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
    const session = event.data.object as Stripe.Checkout.Session;
    if (session.payment_status !== "paid") return;
    const goalId = session.metadata?.goalId;
    const userId = session.metadata?.userId;
    if (!goalId || !userId) return;
    const paymentIntentId =
      typeof session.payment_intent === "string" ? session.payment_intent : session.payment_intent?.id ?? null;
    await fulfillPayment({
      goalId,
      userId,
      amountCents: session.amount_total ?? 0,
      sessionId: session.id,
      paymentIntentId,
      dev: false,
    });
    return;
  }
  if (
    event.type === "checkout.session.async_payment_failed" ||
    event.type === "payment_intent.payment_failed"
  ) {
    const object = event.data.object as { metadata?: { goalId?: string } };
    const goalId = object.metadata?.goalId;
    if (!goalId) return;
    const db = await getDb();
    const rows = await db.select().from(goals).where(eq(goals.id, goalId)).limit(1);
    if (!rows[0] || rows[0].paymentStatus === "paid") return;
    await db
      .update(goals)
      .set({ paymentStatus: "failed", updatedAt: new Date() })
      .where(eq(goals.id, goalId));
  }
}
