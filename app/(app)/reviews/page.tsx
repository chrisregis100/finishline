import { civilToday } from "@/lib/domain/dates";
import { currentGoal, planFor, reviewsFor } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function ReviewsPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status === "draft" || goal.status === "pending_payment") {
    return (
      <main id="content" className="main">
        <h1 className="h1">Reviews open with a paid month.</h1>
      </main>
    );
  }
  const days = await planFor(goal.id);
  const reviews = await reviewsFor(goal.id);
  const today = civilToday(goal.timezone);
  return (
    <main id="content" className="main" style={{ display: "grid", gap: 14 }}>
      <div>
        <p className="mono dim">Four looks</p>
        <h1 className="h1">Weekly reviews</h1>
      </div>
      {[1, 2, 3, 4].map((week) => {
        const marker = days.find((day) => day.reviewWeek === week);
        const saved = reviews.find((review) => review.weekNumber === week);
        const open = marker ? marker.date <= today : false;
        return (
          <article className="card" key={week}>
            <p className="mono dim">Week {week}</p>
            <h2 className="h3" style={{ marginTop: 6 }}>{saved ? saved.summary : open ? "Ready when you are." : "Opens on its scheduled day."}</h2>
            {saved ? <p className="muted" style={{ marginTop: 8 }}>You chose to {saved.decision} the plan. {saved.actualUnits} of {saved.expectedUnits} {goal.unitLabel} that week.</p> : null}
            {open ? (
              <a className="btn btn-ghost btn-sm" href={`/reviews/${week}`} style={{ marginTop: 12 }}>
                {saved ? "Read the review" : `Week ${week} review`}
              </a>
            ) : null}
          </article>
        );
      })}
    </main>
  );
}
