import { CheckInForm } from "@/components/check-in-form";
import { Mark } from "@/components/mark";
import { civilToday } from "@/lib/domain/dates";
import { checkInsFor, currentGoal, planFor } from "@/lib/data";
import { firstName } from "@/lib/config";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function CheckInPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal || goal.status !== "active") {
    return (
      <main id="content" className="main">
        <h1 className="h1">No check-in today.</h1>
        <p className="muted" style={{ marginTop: 8 }}>Check-in is for an active paid month. Rest days and closed months don&apos;t ask for one.</p>
        <a className="btn btn-ghost" href="/today" style={{ marginTop: 18 }}>Back to today</a>
      </main>
    );
  }
  const today = civilToday(goal.timezone);
  const days = await planFor(goal.id);
  const todayRow = days.find((day) => day.date === today);
  const logs = await checkInsFor(goal.id);
  const done = todayRow ? logs.find((log) => log.planDayId === todayRow.id) : undefined;
  const prompt = todayRow
    ? `Evening, ${firstName(user.name)}. Today was ${todayRow.title}. How did it go?`
    : `Evening, ${firstName(user.name)}. Today sits outside this month.`;
  return (
    <main id="content" className="main">
      <div className="mono dim">Day {todayRow?.dayNumber ?? "—"} check-in</div>
      <h1 className="h1" style={{ marginTop: 6 }}>Two minutes.</h1>
      <div className="card" style={{ marginTop: 18, background: "var(--well)", minHeight: 520 }}>
        <div className="msg ai">
          <Mark size={28} />
          <div>
            <p>{prompt}</p>
            {todayRow && !todayRow.isRest && !done ? <CheckInForm /> : null}
            {todayRow?.isRest ? <p style={{ marginTop: 12 }}>Today is a rest day. The plan holds your place.</p> : null}
            {done ? (
              <div data-testid="coach-reply" style={{ marginTop: 12 }}>
                <p className="muted">Saved as {done.outcome}.</p>
                <p style={{ marginTop: 8 }}>{done.aiReply}</p>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </main>
  );
}
