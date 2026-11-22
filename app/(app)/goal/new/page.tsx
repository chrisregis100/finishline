import { Card, Mono } from "@/components/ui";
import { money, PRICE_CENTS, REFUND_CENTS } from "@/lib/config";
import { currentGoal } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function NewGoalPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  const blocked = goal?.status === "active" || goal?.status === "draft" || goal?.status === "pending_payment";
  return (
    <main id="content" className="grid gap-4">
      <Mono>New month</Mono>
      <h1 className="font-display text-4xl font-semibold">Schedule another goal</h1>
      <Card>
        <p>A new month is another {money(PRICE_CENTS)} payment, for a new course, book, or program. If you finish that one, you can request {money(REFUND_CENTS)} back again.</p>
        {blocked ? (
          <p className="mt-3 text-sm text-muted">You already have a month open. Finish it, or let the end date pass, before paying for another.</p>
        ) : (
          <a href="/onboarding" className="mt-4 inline-flex h-12 items-center rounded-[14px] bg-violet-deep px-4 font-semibold text-white">Name the next thing</a>
        )}
      </Card>
    </main>
  );
}
