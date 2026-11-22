import { money, PRICE_CENTS, REFUND_CENTS } from "@/lib/config";
import { currentGoal } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function NewGoalPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  const blocked = goal?.status === "active" || goal?.status === "draft" || goal?.status === "pending_payment";
  return (
    <main id="content" className="main" style={{ display: "grid", gap: 16, maxWidth: 640 }}>
      <p className="mono dim">New month</p>
      <h1 className="h1">Schedule another goal.</h1>
      <article className="card">
        <p>A new month is another {money(PRICE_CENTS)} payment, for a new course, book, or program. If you finish that one, you can request {money(REFUND_CENTS)} back again.</p>
        {blocked ? (
          <p className="muted" style={{ marginTop: 12 }}>You already have a month open. Finish it, or let the end date pass, before paying for another.</p>
        ) : (
          <a href="/onboarding" className="btn btn-primary" style={{ marginTop: 16 }}>Name the next thing</a>
        )}
      </article>
    </main>
  );
}
