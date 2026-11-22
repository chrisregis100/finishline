import { Card, Mono } from "@/components/ui";
import { civilToday } from "@/lib/domain/dates";
import { currentGoal, planFor, reviewsFor } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status === "draft" || goal.status === "pending_payment") {
    return <main id="content"><h1 className="font-display text-4xl font-semibold">Reviews open with a paid month</h1></main>;
  }
  const days = await planFor(goal.id);
  const reviews = await reviewsFor(goal.id);
  const today = civilToday(goal.timezone);
  return (
    <main id="content" className="grid gap-4">
      <div>
        <Mono>Four looks</Mono>
        <h1 className="font-display text-4xl font-semibold">Weekly reviews</h1>
      </div>
      {[1, 2, 3, 4].map((week) => {
        const marker = days.find((day) => day.reviewWeek === week);
        const saved = reviews.find((review) => review.weekNumber === week);
        const open = marker ? marker.date <= today : false;
        return (
          <Card key={week}>
            <Mono>Week {week}</Mono>
            <h2 className="mt-1 font-semibold">{saved ? saved.summary : open ? "Ready when you are." : "Opens on its scheduled day."}</h2>
            {saved ? <p className="mt-2 text-sm text-muted">You chose to {saved.decision} the plan. {saved.actualUnits} of {saved.expectedUnits} {goal.unitLabel} that week.</p> : null}
            {open ? <a className="mt-3 inline-flex font-semibold text-violet-ink" href={`/reviews/${week}`}>{saved ? "Read the review" : "Open the review"}</a> : null}
          </Card>
        );
      })}
    </main>
  );
}
