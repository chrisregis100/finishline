import { Card, Mono } from "@/components/ui";
import { civilToday, describeWeekdays } from "@/lib/domain/dates";
import { weekdaysFor } from "@/lib/domain/plan";
import { currentGoal, planFor } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function PlanPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status === "draft" || goal.status === "pending_payment") {
    return (
      <main id="content">
        <h1 className="font-display text-4xl font-semibold">No plan yet</h1>
        <p className="mt-2 text-muted">Finish setup and payment to see the 30 days.</p>
        <a className="mt-4 inline-flex font-semibold text-violet-ink" href="/onboarding">Continue setup</a>
      </main>
    );
  }
  const days = await planFor(goal.id);
  const today = civilToday(goal.timezone);
  return (
    <main id="content" className="grid gap-4">
      <div>
        <Mono>30 days</Mono>
        <h1 className="mt-1 font-display text-4xl font-semibold">{goal.title}</h1>
        <p className="mt-2 text-muted">{goal.planIntro}</p>
        <p className="mt-2 text-sm text-muted">{goal.minutesPerDay} minutes · {describeWeekdays(weekdaysFor(goal.daysPerWeek))}</p>
      </div>
      <ol className="grid gap-2">
        {days.map((day) => (
          <li key={day.id}>
            <Card className={day.date === today ? "ring-2 ring-violet" : ""}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <Mono>Day {day.dayNumber}{day.date === today ? " · Today" : ""}</Mono>
                  <h2 className="mt-1 font-semibold">{day.title}</h2>
                  <p className="text-sm text-muted">{day.detail}</p>
                </div>
                {day.isReview ? <span className="font-mono text-[10px] uppercase text-violet-ink">Week {day.reviewWeek}</span> : null}
              </div>
            </Card>
          </li>
        ))}
      </ol>
    </main>
  );
}
