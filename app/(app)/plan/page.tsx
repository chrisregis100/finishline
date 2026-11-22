import { describeWeekdays } from "@/lib/domain/dates";
import { weekdaysFor } from "@/lib/domain/plan";
import { loadMonth } from "@/lib/month";
import { dayWord, shortDate, weekRows } from "@/lib/present";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function PlanPage() {
  const user = await requireUser();
  const view = await loadMonth(user.id);
  const goal = view?.goal;
  if (!view || !goal) {
    return (
      <main id="content" className="main">
        <h1 className="h1">No plan yet.</h1>
        <p className="muted" style={{ marginTop: 8 }}>Finish setup and payment to see the 30 days.</p>
        <a className="btn btn-primary" href="/onboarding" style={{ marginTop: 20 }}>Continue setup</a>
      </main>
    );
  }
  const days = view.days;
  const logged = view.checkedIds;
  const today = view.today;
  const byDate = new Map(days.map((day) => [day.date, day]));
  const rows = weekRows(days.map((day) => day.date));
  const studyDays = days.filter((day) => !day.isRest).length;
  const reviews = days.filter((day) => day.isReview).length;
  return (
    <main id="content" className="main">
      <div className="top">
        <div>
          <div className="mono dim desk">{describeWeekdays(weekdaysFor(goal.daysPerWeek))} · {goal.minutesPerDay} min</div>
          <div className="mono dim mob">{goal.daysPerWeek} days a week · {goal.minutesPerDay} min</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{goal.title}</h1>
        </div>
        <div className="mono dim">{shortDate(goal.startDate)} – {shortDate(view.endDate)}</div>
      </div>
      <div className="desk" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: 10, marginTop: 22 }}>
        {[
          [String(goal.totalUnits), goal.unitLabel],
          [String(studyDays), "study days"],
          [String(goal.minutesPerDay), "min a day"],
          [String(reviews), "reviews"],
          [String(goal.unitsDone), "done"],
          [shortDate(view.endDate), "finish"],
        ].map(([value, label]) => (
          <div key={label} className="card" style={{ padding: "14px 16px" }}>
            <div className="h3">{value}</div>
            <div className="mono dim" style={{ marginTop: 4 }}>{label}</div>
          </div>
        ))}
      </div>
      <div className="plan-list">
        {rows.map((row, index) => (
          <section key={index}>
            <div className="mono dim">Week {index + 1}</div>
            <div style={{ fontWeight: 700, marginTop: 4 }}>{row.find(Boolean) ? shortDate(row.find(Boolean)!) : ""}</div>
            {row.map((date) => {
              if (!date) return null;
              const day = byDate.get(date);
              if (!day) return null;
              return (
                <div key={day.id} className={day.date === today ? "plan-day on" : "plan-day"}>
                  <div className="when">
                    <div className="mono dim">{dayWord(day.date)}</div>
                    <div style={{ fontWeight: 700 }}>{day.dayNumber}</div>
                  </div>
                  <div style={{ fontWeight: 650 }}>{day.isRest ? "Rest" : day.title}</div>
                </div>
              );
            })}
          </section>
        ))}
      </div>
      <div className="desk" style={{ display: "grid", gap: 14, marginTop: 22 }}>
        {rows.map((row, index) => (
          <div className="wk" key={index}>
            <div>
              <div className="mono dim">Week {index + 1}</div>
              <div style={{ fontWeight: 700, marginTop: 4 }}>{row.find(Boolean) ? shortDate(row.find(Boolean)!) : ""}</div>
            </div>
            {row.map((date, column) => {
              if (!date) return <div key={column} />;
              const day = byDate.get(date);
              if (!day) return <div key={date} />;
              const classes = [
                "day",
                day.date === today ? "today" : "",
                day.date < today && logged.has(day.id) ? "done" : "",
                day.date < today && !day.isRest && !logged.has(day.id) ? "miss" : "",
                day.isReview ? "rev" : "",
                day.dayNumber === 30 ? "fin" : "",
              ].filter(Boolean).join(" ");
              return (
                <div key={day.id} className={classes}>
                  <div className="mono dim">{dayWord(day.date)} {day.dayNumber}</div>
                  <div className="l" style={{ fontSize: 13, fontWeight: 650 }}>{day.isRest ? "Rest" : day.title}</div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
      <p className="muted" style={{ marginTop: 18, fontSize: 13 }}>{goal.planIntro}</p>
    </main>
  );
}
