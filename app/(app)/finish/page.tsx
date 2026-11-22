import { Card, Mono } from "@/components/ui";
import { money, REFUND_CENTS } from "@/lib/config";
import { currentGoal, goalFacts, refundFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function FinishPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/today");
  const request = await refundFor(goal.id);
  const decision = goalFacts(goal, request);
  const finished = goal.status === "finished" && decision.eligible;
  return (
    <main id="content" className="grid gap-4">
      <Mono>Day 30</Mono>
      {finished ? (
        <Card className="bg-gold text-[#3A2500]">
          <h1 className="font-display text-4xl font-semibold">You finished.</h1>
          <p className="mt-3 text-lg">{goal.title} is done. {money(REFUND_CENTS)} can come back after a review.</p>
          <a href="/refund" className="mt-5 inline-flex h-12 items-center justify-center rounded-[14px] bg-[#17171F] px-4 font-semibold text-white">Request {money(REFUND_CENTS)} back</a>
        </Card>
      ) : goal.status === "unfinished" || (goal.status === "finished" && !decision.eligible && !request) ? (
        <Card>
          <h1 className="font-display text-4xl font-semibold">The month is over.</h1>
          <p className="mt-3 text-muted">{decision.eligible ? "" : decision.reason} You completed {goal.unitsDone} of {goal.totalUnits} {goal.unitLabel}.</p>
          <a href="/goal/new" className="mt-5 inline-flex h-12 items-center justify-center rounded-[14px] bg-violet-deep px-4 font-semibold text-white">Schedule a new month</a>
        </Card>
      ) : request ? (
        <Card>
          <h1 className="font-display text-4xl font-semibold">Refund {request.status}</h1>
          <p className="mt-2 text-muted">{request.status === "approved" ? `${money(request.amountCents)} was approved${request.simulated ? " in test mode" : ""}.` : request.status === "pending" ? "It's with the review queue." : "This request was not approved."}</p>
          <a className="mt-4 inline-flex font-semibold text-violet-ink" href="/refund">See the request</a>
        </Card>
      ) : (
        <Card>
          <h1 className="font-display text-4xl font-semibold">The finish line isn&apos;t here yet.</h1>
          <p className="mt-2 text-muted">Keep the daily block. This page opens when the units are done or the end date passes.</p>
          <a className="mt-4 inline-flex font-semibold text-violet-ink" href="/today">Back to today</a>
        </Card>
      )}
    </main>
  );
}
