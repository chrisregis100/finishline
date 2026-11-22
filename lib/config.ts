import { PRICE_CENTS, REFUND_CENTS } from "./domain/plan";

export { PRICE_CENTS, REFUND_CENTS };

export function stripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

export function devCheckoutEnabled() {
  if (process.env.NODE_ENV === "production") return false;
  if (process.env.STRIPE_DEV_FALLBACK === "1") return true;
  return !process.env.STRIPE_SECRET_KEY;
}

export function devToolsEnabled() {
  return process.env.NODE_ENV !== "production" && process.env.ENABLE_DEV_TOOLS === "1";
}

export function googleEnabled() {
  return Boolean(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);
}

export function emailConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM);
}

export function aiConfigured() {
  return Boolean(process.env.XAI_API_KEY);
}

export function adminEmails() {
  return (process.env.ADMIN_EMAILS ?? "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean);
}

export function isAdminEmail(email: string) {
  return adminEmails().includes(email.toLowerCase());
}

export function money(cents: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(cents / 100);
}

export function firstName(name: string) {
  return name.trim().split(/\s+/)[0] || "there";
}

export function safeNext(value: unknown) {
  if (typeof value !== "string") return "/today";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/today";
  return value;
}
