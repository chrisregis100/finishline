"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { auth } from "./auth";
import { devCheckoutEnabled, devToolsEnabled, emailConfigured, isAdminEmail, safeNext, stripeConfigured } from "./config";
import {
  completeUnits,
  currentGoal,
  decideRefund,
  fulfillPayment,
  generateGoalPlan,
  recordCheckIn,
  requestRefund,
  saveAvatar,
  saveCourse,
  savePace,
  saveWeeklyReview,
  shiftGoalToDay,
} from "./data";
import { AppError, errorMessage } from "./errors";
import { latestResetLink } from "./mail";
import { requireAdmin, requireUser, requestOrigin } from "./session";
import { getStripe } from "./stripe/client";
import {
  checkInSchema,
  courseSchema,
  deleteAccountSchema,
  emailChangeSchema,
  fieldErrors,
  paceSchema,
  passwordChangeSchema,
  profileSchema,
  refundRequestSchema,
  reviewSchema,
  signInSchema,
  signUpSchema,
  type FieldErrors,
} from "./validators";

export interface FormState {
  ok: boolean;
  message?: string;
  fieldErrors?: FieldErrors;
  devLink?: string;
  reply?: string;
  unitsDone?: number;
  totalUnits?: number;
}

function fail(error: unknown, fallback?: string): FormState {
  if (error instanceof AppError) return { ok: false, message: error.message };
  const raw = error instanceof Error ? error.message : "";
  if (/exist|already/i.test(raw)) return { ok: false, message: "An account with that email already exists." };
  if (/invalid email or password|invalid password|credentials/i.test(raw)) {
    return { ok: false, message: "Email or password doesn't match." };
  }
  console.error(error);
  return { ok: false, message: errorMessage(error, fallback) };
}

export async function signUpAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = signUpSchema.safeParse({
    name: formData.get("name"),
    email: formData.get("email"),
    password: formData.get("password"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) return { ok: false, message: "Check the form.", fieldErrors: fieldErrors(parsed.error) };
  try {
    await auth.api.signUpEmail({
      body: {
        name: parsed.data.name,
        email: parsed.data.email,
        password: parsed.data.password,
      },
      headers: await headers(),
    });
  } catch (error) {
    return fail(error, "We couldn't create the account.");
  }
  redirect("/onboarding");
}

export async function signInAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const parsed = signInSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
    next: formData.get("next"),
  });
  if (!parsed.success) return { ok: false, message: "Check the form.", fieldErrors: fieldErrors(parsed.error) };
  try {
    await auth.api.signInEmail({
      body: { email: parsed.data.email, password: parsed.data.password },
      headers: await headers(),
    });
  } catch (error) {
    return fail(error, "Email or password doesn't match.");
  }
  redirect(safeNext(parsed.data.next));
}

export async function signOutAction() {
  await auth.api.signOut({ headers: await headers() });
  redirect("/");
}

export async function forgotPasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  if (!email.includes("@")) return { ok: false, message: "Use a real email.", fieldErrors: { email: "Use a real email." } };
  try {
    await auth.api.requestPasswordReset({
      body: { email, redirectTo: "/reset-password" },
      headers: await headers(),
    });
  } catch (error) {
    return fail(error, "We couldn't start a reset.");
  }
  const devLink = emailConfigured() ? undefined : ((await latestResetLink(email)) ?? undefined);
  return {
    ok: true,
    message: emailConfigured()
      ? "If that email has an account, a reset link is on its way."
      : "Email delivery isn't configured. In this environment the reset link is shown here.",
    devLink,
  };
}

export async function resetPasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const password = String(formData.get("password") ?? "");
  const confirm = String(formData.get("confirm") ?? "");
  const token = String(formData.get("token") ?? "");
  if (password.length < 8) return { ok: false, message: "Use at least 8 characters." };
  if (password !== confirm) return { ok: false, message: "Those passwords don't match." };
  if (!token) return { ok: false, message: "This reset link is missing its token." };
  try {
    await auth.api.resetPassword({ body: { newPassword: password, token }, headers: await headers() });
  } catch (error) {
    return fail(error, "That reset link is invalid or expired.");
  }
  redirect("/sign-in?reset=1");
}

export async function saveCourseAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = courseSchema.safeParse({
    title: formData.get("title"),
    sourceUrl: formData.get("sourceUrl") ?? "",
    kind: formData.get("kind"),
    unitLabel: formData.get("unitLabel"),
    totalUnits: formData.get("totalUnits"),
    startingUnits: formData.get("startingUnits"),
  });
  if (!parsed.success) return { ok: false, message: "Check the form.", fieldErrors: fieldErrors(parsed.error) };
  try {
    await saveCourse(user.id, parsed.data);
  } catch (error) {
    return fail(error);
  }
  redirect("/onboarding/pace");
}

export async function savePaceAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = paceSchema.safeParse({
    minutesPerDay: formData.get("minutesPerDay"),
    daysPerWeek: formData.get("daysPerWeek"),
    startDate: formData.get("startDate"),
    timezone: formData.get("timezone") || "UTC",
  });
  if (!parsed.success) return { ok: false, message: "Check the form.", fieldErrors: fieldErrors(parsed.error) };
  try {
    await savePace(user.id, parsed.data);
  } catch (error) {
    return fail(error);
  }
  redirect("/onboarding/building");
}

export async function generatePlanAction(): Promise<FormState> {
  const user = await requireUser();
  try {
    await generateGoalPlan(user.id);
  } catch (error) {
    return fail(error);
  }
  redirect("/onboarding/plan");
}

export async function startCheckoutAction() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status !== "pending_payment") {
    redirect("/onboarding");
  }
  if (!stripeConfigured()) {
    await fulfillPayment({
      goalId: goal.id,
      userId: user.id,
      amountCents: goal.amountCents,
      sessionId: null,
      paymentIntentId: `dev_${goal.id}`,
      dev: true,
    });
    redirect("/today");
  }
  const origin = await requestOrigin();
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    customer_email: user.email,
    client_reference_id: goal.id,
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: goal.amountCents,
          product_data: {
            name: "FinishLine · 30 days",
            description: goal.title.slice(0, 120),
          },
        },
      },
    ],
    success_url: `${origin}/onboarding/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/onboarding/checkout?canceled=1`,
    metadata: { goalId: goal.id, userId: user.id },
    payment_intent_data: { metadata: { goalId: goal.id, userId: user.id } },
  });
  if (!session.url) throw new AppError("Stripe didn't return a checkout link.");
  redirect(session.url);
}

export async function startDevCheckoutAction() {
  if (!devCheckoutEnabled()) redirect("/onboarding/checkout");
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status !== "pending_payment") redirect("/onboarding");
  await fulfillPayment({
    goalId: goal.id,
    userId: user.id,
    amountCents: goal.amountCents,
    sessionId: null,
    paymentIntentId: `dev_${goal.id}`,
    dev: true,
  });
  redirect("/today");
}

export async function checkInAction(input: {
  outcome: "done" | "partly" | "missed";
  note: string;
  clientId: string;
}): Promise<FormState> {
  const user = await requireUser();
  const parsed = checkInSchema.safeParse(input);
  if (!parsed.success) return { ok: false, message: "Choose how the day went." };
  try {
    const result = await recordCheckIn({
      userId: user.id,
      name: user.name,
      outcome: parsed.data.outcome,
      note: parsed.data.note,
      clientId: parsed.data.clientId,
    });
    return {
      ok: true,
      reply: result.checkIn.aiReply,
      unitsDone: result.goal.unitsDone,
      totalUnits: result.goal.totalUnits,
      message: result.replay ? "This check-in was already saved." : "Check-in saved.",
    };
  } catch (error) {
    return fail(error);
  }
}

export async function reviewAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = reviewSchema.safeParse({
    week: formData.get("week"),
    decision: formData.get("decision"),
    minutesPerDay: formData.get("minutesPerDay") || undefined,
    daysPerWeek: formData.get("daysPerWeek") || undefined,
  });
  if (!parsed.success) return { ok: false, message: "Choose whether to keep or adjust the plan." };
  try {
    await saveWeeklyReview({ userId: user.id, ...parsed.data });
  } catch (error) {
    return fail(error);
  }
  redirect(`/reviews/${parsed.data.week}?saved=1`);
}

export async function refundAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const parsed = refundRequestSchema.safeParse({ note: formData.get("note") ?? "" });
  if (!parsed.success) return { ok: false, message: "Shorten the note." };
  try {
    await requestRefund(user.id, parsed.data.note);
  } catch (error) {
    return fail(error);
  }
  redirect("/refund?requested=1");
}

export async function adminRefundAction(formData: FormData) {
  const admin = await requireAdmin();
  if (admin.role !== "admin" && !isAdminEmail(admin.email)) redirect("/today");
  const requestId = String(formData.get("requestId") ?? "");
  const approve = formData.get("decision") === "approve";
  const note = String(formData.get("note") ?? "");
  try {
    await decideRefund({ requestId, adminId: admin.id, approve, note });
  } catch (error) {
    redirect(`/admin/refunds?error=${encodeURIComponent(errorMessage(error))}`);
  }
  redirect("/admin/refunds?saved=1");
}

export async function updateProfileAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const parsed = profileSchema.safeParse({ name: formData.get("name") });
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrors(parsed.error), message: "Check your name." };
  try {
    await auth.api.updateUser({ body: { name: parsed.data.name }, headers: await headers() });
  } catch (error) {
    return fail(error);
  }
  return { ok: true, message: "Name saved." };
}

export async function updateEmailAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const parsed = emailChangeSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrors(parsed.error), message: "Check the form." };
  try {
    await auth.api.signInEmail({
      body: { email: String(formData.get("currentEmail") ?? ""), password: parsed.data.password },
      headers: await headers(),
    });
    await auth.api.changeEmail({
      body: { newEmail: parsed.data.email, callbackURL: "/profile" },
      headers: await headers(),
    });
  } catch (error) {
    return fail(error, "We couldn't change the email. Check your password.");
  }
  return { ok: true, message: "Email updated." };
}

export async function updatePasswordAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const parsed = passwordChangeSchema.safeParse({
    currentPassword: formData.get("currentPassword"),
    newPassword: formData.get("newPassword"),
    confirm: formData.get("confirm"),
  });
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrors(parsed.error), message: "Check the form." };
  try {
    await auth.api.changePassword({
      body: {
        currentPassword: parsed.data.currentPassword,
        newPassword: parsed.data.newPassword,
        revokeOtherSessions: true,
      },
      headers: await headers(),
    });
  } catch (error) {
    return fail(error, "The current password doesn't match.");
  }
  return { ok: true, message: "Password updated. Other sessions were signed out." };
}

export async function updateAvatarAction(_prev: FormState, formData: FormData): Promise<FormState> {
  const user = await requireUser();
  const dataUrl = String(formData.get("dataUrl") ?? "");
  try {
    await saveAvatar(user.id, dataUrl);
  } catch (error) {
    return fail(error);
  }
  return { ok: true, message: "Photo saved." };
}

export async function deleteAccountAction(_prev: FormState, formData: FormData): Promise<FormState> {
  await requireUser();
  const parsed = deleteAccountSchema.safeParse({
    password: formData.get("password"),
    confirm: formData.get("confirm"),
    understand: formData.get("understand"),
  });
  if (!parsed.success) return { ok: false, fieldErrors: fieldErrors(parsed.error), message: "Confirm the deletion." };
  try {
    await auth.api.deleteUser({ body: { password: parsed.data.password }, headers: await headers() });
  } catch (error) {
    return fail(error, "We couldn't delete the account. Check your password.");
  }
  redirect("/");
}

export async function devShiftAction(formData: FormData) {
  if (!devToolsEnabled()) redirect("/today");
  const user = await requireUser();
  const day = Number(formData.get("day"));
  await shiftGoalToDay(user.id, day);
  revalidatePath("/", "layout");
  redirect("/today");
}

export async function devCompleteAction() {
  if (!devToolsEnabled()) redirect("/today");
  const user = await requireUser();
  await completeUnits(user.id);
  revalidatePath("/", "layout");
  redirect("/finish");
}
