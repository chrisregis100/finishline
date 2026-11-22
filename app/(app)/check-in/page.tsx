import { CheckInForm } from "@/components/check-in-form";
import { Mark } from "@/components/mark";
import { checkInsFor } from "@/lib/data";
import { loadMonth } from "@/lib/month";
import { firstName } from "@/lib/config";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function CheckInPage() {
  const user = await requireUser();
  const view = await loadMonth(user.id);
  const goal = view?.goal;
  if (!view || !goal || goal.status !== "active") {
    return (
      <main id="content" className="main">
        <h1 className="h1">No check-in today.</h1>
        <p className="muted" style={{ marginTop: 8 }}>Check-in is for an active paid month. Rest days and closed months don&apos;t ask for one.</p>
        <a className="btn btn-ghost" href="/today" style={{ marginTop: 18 }}>Back to today</a>
      </main>
    );
  }
  const todayRow = view.todayRow;
  const saved = view.checkedToday && todayRow
    ? (await checkInsFor(goal.id)).find((log) => log.planDayId === todayRow.id)
    : undefined;
  const prompt = todayRow
    ? `Evening, ${firstName(user.name)}. Today was ${todayRow.title}. How did it go?`
    : `Evening, ${firstName(user.name)}. Today sits outside this month.`;
  const upcoming = view.days.filter((day) => day.dayNumber > view.dayNumber && !day.isRest).slice(0, 3);
  return (
    <main id="content" className="main">
      <div className="mono dim">~2 min</div>
      <h1 className="h1" style={{ marginTop: 6 }}>Day {view.dayNumber} check-in</h1>
      <div className="checkin-grid">
        <div className="card" style={{ background: "var(--well)" }}>
          <div className="msg ai">
            <Mark size={28} />
            <div>
              <p>{prompt}</p>
              {todayRow && !todayRow.isRest && !saved ? <CheckInForm /> : null}
              {todayRow?.isRest ? <p style={{ marginTop: 12 }}>Today is a rest day. The plan holds your place.</p> : null}
              {saved ? (
                <div data-testid="coach-reply" style={{ marginTop: 12 }}>
                  <p className="muted">Saved as {saved.outcome}.</p>
                  <p style={{ marginTop: 8 }}>{saved.aiReply}</p>
                </div>
              ) : null}
            </div>
          </div>
        </div>
        <aside className="card desk">
          <div className="mono dim">What&apos;s next</div>
          <div style={{ display: "grid", gap: 12, marginTop: 14 }}>
            {upcoming.map((day) => (
              <div key={day.id}>
                <div className="mono dim">Day {day.dayNumber}</div>
                <div style={{ fontWeight: 700 }}>{day.title}</div>
              </div>
            ))}
            {upcoming.length === 0 ? <p className="muted">This is the last block.</p> : null}
          </div>
        </aside>
      </div>
    </main>
  );
}
