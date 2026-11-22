import { SnapshotSaver } from "@/components/snapshot";
import { Banner, Card, Mono } from "@/components/ui";
import { devToolsEnabled, money, REFUND_CENTS } from "@/lib/config";
import { formatLongDate } from "@/lib/domain/dates";
import { checkInsFor, currentGoal, dashboardPace, planFor, reviewsFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { devCompleteAction, devShiftAction } from "@/lib/actions";

export const dynamic = "force-dynamic";

export default async function TodayPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) {
    return (
      <main id="content">
        <Mono>No month</Mono>
        <h1 className="mt-2 font-display text-4xl font-semibold">Nothing in progress</h1>
        <p className="mt-2 text-muted">Start a 30-day month for one course, book, or program you already own.</p>
        <a href="/onboarding" className="mt-6 inline-flex h-12 items-center rounded-[14px] bg-violet-deep px-4 font-semibold text-white">Start a month</a>
      </main>
    );
  }
  if (goal.status === "draft" || goal.status === "pending_payment") {
    return (
      <main id="content">
        <Mono>{goal.status === "draft" ? "Setup" : "Payment"}</Mono>
        <h1 className="mt-2 font-display text-4xl font-semibold">{goal.title}</h1>
        <p className="mt-2 text-muted">{goal.status === "draft" ? "The plan isn't built yet." : "The plan is ready. The month starts when the $79 is paid."}</p>
        <a href={goal.status === "draft" ? "/onboarding" : "/onboarding/checkout"} className="mt-6 inline-flex h-12 items-center rounded-[14px] bg-violet-deep px-4 font-semibold text-white">
          {goal.status === "draft" ? "Continue setup" : "Go to payment"}
        </a>
      </main>
    );
  }
  const days = await planFor(goal.id);
  const logs = await checkInsFor(goal.id);
  const reviews = await reviewsFor(goal.id);
  const pace = dashboardPace(goal, days);
  const todayRow = days.find((day) => day.date === pace.today);
  const checked = todayRow ? logs.some((log) => log.planDayId === todayRow.id) : false;
  const dueReview = days.find((day) => day.isReview && day.date <= pace.today && !reviews.some((review) => review.weekNumber === day.reviewWeek));
  const ratio = Math.min(100, Math.round((goal.unitsDone / goal.totalUnits) * 100));
  return (
    <main id="content" className="grid gap-4">
      <SnapshotSaver
        snapshot={{
          title: goal.title,
          dayLabel: todayRow ? `Day ${todayRow.dayNumber} of 30` : "FinishLine",
          task: todayRow?.title ?? goal.title,
          detail: todayRow?.detail ?? "",
          unitsDone: goal.unitsDone,
          totalUnits: goal.totalUnits,
          unitLabel: goal.unitLabel,
          savedAt: new Date().toISOString(),
        }}
      />
      <div>
        <Mono>{todayRow ? formatLongDate(todayRow.date) : "This month"}</Mono>
        <h1 className="mt-1 font-display text-4xl font-semibold tracking-tight">{goal.title}</h1>
      </div>
      {goal.status === "finished" ? (
        <Banner tone="gold">You finished the units you set. You can request {money(REFUND_CENTS)} back.</Banner>
      ) : null}
      {goal.status === "unfinished" ? (
        <Banner tone="info">The month is over and the units aren&apos;t done. The $79 stays. You can schedule a new month.</Banner>
      ) : null}
      {dueReview ? <Banner tone="info"><a className="font-semibold text-violet-ink" href={`/reviews/${dueReview.reviewWeek}`}>Week {dueReview.reviewWeek} review is ready.</a></Banner> : null}
      <Card>
        <Mono>Today</Mono>
        <h2 className="mt-2 font-display text-3xl font-semibold">{todayRow?.title ?? "No block today"}</h2>
        <p className="mt-2 text-muted">{todayRow?.detail}</p>
        <div className="mt-4 h-2 overflow-hidden rounded-full bg-[#EEF0F6]" aria-hidden="true">
          <div className="h-full rounded-full bg-violet-deep" style={{ width: `${ratio}%` }} />
        </div>
        <p className="mt-2 text-sm text-muted">{goal.unitsDone} of {goal.totalUnits} {goal.unitLabel} · {pace.status === "on" ? "On pace" : pace.status === "ahead" ? "Ahead" : "Behind"}</p>
        {goal.status === "active" && todayRow && !todayRow.isRest && !checked ? (
          <a href="/check-in" className="mt-4 inline-flex h-12 w-full items-center justify-center rounded-[14px] bg-violet-deep font-semibold text-white lg:w-auto lg:px-6">Check in</a>
        ) : null}
        {checked ? <p className="mt-4 text-sm font-semibold text-ok">Today&apos;s check-in is in.</p> : null}
      </Card>
      {goal.status === "finished" ? <a href="/finish" className="inline-flex h-12 items-center justify-center rounded-[14px] bg-gold font-semibold text-[#3A2500]">Review the finish</a> : null}
      {goal.status === "unfinished" ? <a href="/finish" className="inline-flex h-12 items-center justify-center rounded-[14px] border border-line bg-white font-semibold">See the result</a> : null}
      {devToolsEnabled() ? (
        <Card>
          <Mono>Dev tools</Mono>
          <form action={devShiftAction} className="mt-3 flex gap-2">
            <label className="sr-only" htmlFor="day">Jump to day</label>
            <input id="day" name="day" type="number" min={1} max={30} defaultValue={7} className="h-12 w-24 rounded-xl border border-line px-3" />
            <button className="h-12 rounded-[14px] border border-line px-3 font-semibold" type="submit">Shift calendar</button>
          </form>
          <form action={devCompleteAction} className="mt-2">
            <button className="h-12 rounded-[14px] border border-line px-3 font-semibold" type="submit">Mark units finished</button>
          </form>
        </Card>
      ) : null}
    </main>
  );
}
