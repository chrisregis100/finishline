import { desc, eq } from "drizzle-orm";
import { emailConfigured } from "./config";
import { getDb } from "./db";
import { mailOutbox } from "./db/schema";
import { createId } from "./ids";

export async function deliverPasswordReset(email: string, url: string) {
  const db = await getDb();
  await db.insert(mailOutbox).values({
    id: createId("mail"),
    email: email.toLowerCase(),
    url,
    purpose: "reset",
  });
  if (!emailConfigured()) return { delivered: false as const };
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: process.env.EMAIL_FROM,
      to: email,
      subject: "Reset your FinishLine password",
      text: `Reset your FinishLine password:\n${url}\n\nThis link expires in one hour. If you didn't ask, ignore this email.`,
    }),
  });
  if (!response.ok) {
    console.error("Resend failed", response.status, await response.text());
    return { delivered: false as const };
  }
  return { delivered: true as const };
}

export async function latestResetLink(email: string) {
  const db = await getDb();
  const rows = await db
    .select()
    .from(mailOutbox)
    .where(eq(mailOutbox.email, email.toLowerCase()))
    .orderBy(desc(mailOutbox.createdAt))
    .limit(1);
  return rows[0]?.url ?? null;
}
