import { CheckInForm } from "@/components/check-in-form";
import { Mono } from "@/components/ui";
import { civilToday } from "@/lib/domain/dates";
import { currentGoal, planFor, checkInsFor } from "@/lib/data";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function CheckInPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status !== "active") {
    return (
      <main id="content">
        <h1 className="font-display text-4xl font-semibold">No check-in today</h1>
        <p className="mt-2 text-muted">Check-in is for an active paid month. Rest days and closed months don&apos;t ask for one.</p>
        <a className="mt-4 inline-flex font-semibold text-violet-ink" href="/today">Back to today</a>
      </main>
    );
  }
  const today = civilToday(goal.timezone);
  const days = await planFor(goal.id);
  const todayRow = days.find((day) => day.date === today);
  const logs = await checkInsFor(goal.id);
  const done = todayRow ? logs.find((log) => log.planDayId === todayRow.id) : undefined;
  return (
    <main id="content" className="grid gap-4">
      <Mono>Two minutes</Mono>
      <h1 className="font-display text-4xl font-semibold">How did it go?</h1>
      {todayRow ? <p className="text-muted">{todayRow.title}. {todayRow.detail}</p> : <p className="text-muted">Today is outside this month.</p>}
      {todayRow?.isRest ? <p>Today is a rest day. The plan holds your place.</p> : null}
      {done ? (
        <div className="rounded-[22px] border border-line bg-white p-5">
          <p className="font-semibold">Already saved as {done.outcome}.</p>
          <p className="mt-2 leading-7">{done.aiReply}</p>
        </div>
      ) : null}
      {todayRow && !todayRow.isRest && !done ? <CheckInForm /> : null}
    </main>
  );
}
