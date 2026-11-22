import { JourneyPath } from "@/components/journey-path";
import Link from "next/link";
import { SnapshotSaver } from "@/components/snapshot";
import { devToolsEnabled, money, REFUND_CENTS } from "@/lib/config";
import { checkInsFor, currentGoal, dashboardPace, planFor, reviewsFor } from "@/lib/data";
import { devCompleteAction, devShiftAction } from "@/lib/actions";
import {
  daysBetween,
  greeting,
  lessonRows,
  monthDay,
  paceLine,
  shortDate,
  shortGreeting,
  unitNoun,
} from "@/lib/present";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

const DESKTOP_PATH = "M50 250 C 250 250 300 150 470 170 S 760 240 940 120";
const MOBILE_PATH = "M18 140 C65 140 76 90 135 103 S215 154 300 94";

export default async function TodayPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) {
    return (
      <main id="content" className="main">
        <p className="mono iris">No goal</p>
        <h1 className="h1" style={{ marginTop: 8 }}>Nothing in progress.</h1>
        <p className="muted" style={{ marginTop: 8 }}>Start a 30-day month for one course, book, or program you already own.</p>
        <a className="btn btn-primary" href="/onboarding" style={{ marginTop: 24 }}>Start a month</a>
      </main>
    );
  }
  if (goal.status === "draft" || goal.status === "pending_payment") {
    return (
      <main id="content" className="main">
        <p className="mono iris">{goal.status === "draft" ? "Setup" : "Payment"}</p>
        <h1 className="h1" style={{ marginTop: 8 }}>{goal.title}</h1>
        <p className="muted" style={{ marginTop: 8 }}>
          {goal.status === "draft" ? "The plan isn't built yet." : "The plan is ready. The month starts when the $79 is paid."}
        </p>
        <a className="btn btn-primary" href={goal.status === "draft" ? "/onboarding" : "/onboarding/checkout"} style={{ marginTop: 24 }}>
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
  const logged = new Set(logs.map((log) => log.planDayId));
  const checked = todayRow ? logged.has(todayRow.id) : false;
  const dueReview = days.find(
    (day) => day.isReview && day.date <= pace.today && !reviews.some((review) => review.weekNumber === day.reviewWeek),
  );
  const dayNumber = todayRow?.dayNumber ?? (pace.today > goal.endDate ? 30 : 1);
  const rows = todayRow
    ? lessonRows({ ...todayRow, unitLabel: goal.unitLabel, minutes: goal.minutesPerDay })
    : [];
  const workSoFar = days.filter((day) => !day.isRest && day.date <= pace.today);
  const kept = workSoFar.filter((day) => logged.has(day.id) || (day.date === pace.today && !checked));
  const missed = workSoFar.filter((day) => day.date < pace.today && !logged.has(day.id));
  const recent = workSoFar.slice(-11);
  const nextReview = days.find((day) => day.isReview && day.date >= pace.today);
  const daysLeft = Math.max(0, daysBetween(pace.today, goal.endDate));
  const ratio = goal.totalUnits === 0 ? 0 : Math.min(1, goal.unitsDone / goal.totalUnits);
  const missDays = missed.map((day) => day.dayNumber);
  const finished = goal.status === "finished";
  const openCourse = goal.sourceUrl;

  return (
    <main id="content" className="main">
      <SnapshotSaver
        snapshot={{
          title: goal.title,
          dayLabel: `Day ${dayNumber} of 30`,
          task: todayRow?.title ?? goal.title,
          detail: todayRow?.detail ?? "",
          unitsDone: goal.unitsDone,
          totalUnits: goal.totalUnits,
          unitLabel: goal.unitLabel,
          savedAt: new Date().toISOString(),
        }}
      />
      <header className="top desk">
        <div>
          <div className="mono dim">{todayRow ? monthDay(todayRow.date) : monthDay(pace.today)}</div>
          <h1 className="h1" style={{ marginTop: 6 }}>{greeting(user.name)}</h1>
        </div>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <span className="pill">{`Day ${dayNumber} of 30`}</span>
          <a className="btn btn-ghost btn-sm" href="/plan">View plan</a>
        </div>
      </header>

      <div className="mob" style={{ marginBottom: 16 }}>
        <div className="mono dim">{todayRow ? `${monthDay(todayRow.date)} · Day ${dayNumber}` : `Day ${dayNumber}`}</div>
        <h1 className="lt" style={{ marginTop: 6 }}>{shortGreeting(user.name)}</h1>
      </div>

      {goal.status === "finished" ? (
        <p className="banner" role="status" style={{ marginBottom: 16 }}>
          You finished the units you set. <a href="/finish">Request {money(REFUND_CENTS)} back</a>
        </p>
      ) : null}
      {goal.status === "unfinished" ? (
        <p className="banner" role="status" style={{ marginBottom: 16 }}>
          The month is over and the units aren&apos;t done. The $79 stays. <a href="/goal/new">Schedule a new month</a>
        </p>
      ) : null}

      <div className="desk" style={{ display: "grid", gridTemplateColumns: "1.35fr .85fr", gap: 18, alignItems: "start" }}>
        <TaskCard
          todayRow={todayRow}
          rows={rows}
          checked={checked}
          active={goal.status === "active"}
          openCourse={openCourse}
          minutes={goal.minutesPerDay}
        />
        <RoutineNote title={todayRow?.title ?? goal.title} minutes={goal.minutesPerDay} checked={checked} />
      </div>

      <div className="mob">
        <TaskCard
          todayRow={todayRow}
          rows={rows}
          checked={checked}
          active={goal.status === "active"}
          openCourse={openCourse}
          minutes={goal.minutesPerDay}
        />
        <div className="card" style={{ marginTop: 14, padding: "14px 16px", position: "relative", overflow: "hidden", height: 166 }}>
          <JourneyPath d={MOBILE_PATH} today={dayNumber} miss={missDays} width={320} height={166} sw={0.55} finished={finished} />
          <Coin compact />
        </div>
        <RoutineNote title={todayRow?.title ?? goal.title} minutes={goal.minutesPerDay} checked={checked} />
        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, fontSize: 13 }}>
          <span><b>{kept.length}</b> of {workSoFar.length} days checked in</span>
          {nextReview ? <a className="iris" href={dueReview ? `/reviews/${dueReview.reviewWeek}` : "/reviews"} style={{ fontWeight: 700 }}>{dueReview ? `Week ${dueReview.reviewWeek} review` : `Review ${shortDate(nextReview.date)}`}</a> : null}
        </div>
      </div>

      <section className="card desk" style={{ marginTop: 18, position: "relative", overflow: "hidden", height: 300, padding: 0 }}>
        <div style={{ position: "absolute", left: 22, top: 18 }}>
          <div className="mono iris">You are here</div>
          <div className="display" style={{ fontSize: 28, fontWeight: 700 }}>Day {dayNumber}</div>
          <div className="muted" style={{ fontSize: 13 }}>{goal.unitsDone} of {goal.totalUnits} {unitNoun(goal.unitLabel, goal.totalUnits)} · {daysLeft} days to go</div>
        </div>
        <JourneyPath
          d={DESKTOP_PATH}
          today={dayNumber}
          miss={missDays}
          width={980}
          height={300}
          reviewLabels
          labels={[1, 2, 3]}
          labelDy={{ 7: 26, 14: 28, 21: -16 }}
          finished={finished}
        />
        <div className="coin" style={{ position: "absolute", right: 28, top: 24, width: 92, height: 92 }}>
          <div>
            <b style={{ fontSize: 26 }}>+$40</b>
            <small>{finished ? "ready" : "waiting"}</small>
          </div>
        </div>
      </section>

      <section className="desk" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 16, marginTop: 16 }}>
        <article className="card">
          <div className="mono dim">Consistency</div>
          <div className="h2" style={{ marginTop: 8 }}>{Math.max(0, kept.length - (todayRow && !todayRow.isRest && !checked ? 1 : 0))} of {workSoFar.length} days</div>
          <div style={{ display: "flex", gap: 6, marginTop: 14 }} aria-hidden="true">
            {recent.map((day) => {
              const hit = logged.has(day.id);
              const isToday = day.date === pace.today;
              return (
                <span key={day.id} style={{ width: 22, height: 22, borderRadius: 6, background: hit ? "var(--iris)" : isToday ? "var(--iris-t)" : "#fff", border: hit ? "none" : "1.5px dashed var(--line2)" }} />
              );
            })}
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>
            {missed.length === 0 ? "Every work day so far." : `${missed.length === 1 ? "One missed" : `${missed.length} missed`}. The rest of the month was redrawn.`}
          </p>
        </article>
        <article className="card">
          <div className="mono dim">Progress</div>
          <div className="h2" style={{ marginTop: 8 }}>{goal.unitsDone} of {goal.totalUnits} {unitNoun(goal.unitLabel, goal.totalUnits)}</div>
          <div className="bar" style={{ marginTop: 16 }} aria-hidden="true">
            <span style={{ width: `${ratio * 100}%` }} />
          </div>
          <p className="muted" style={{ fontSize: 13, marginTop: 12 }}>{paceLine(goal.endDate, pace.status)}</p>
        </article>
        <article className="card">
          <div className="mono dim">Next weekly review</div>
          <div className="h2" style={{ marginTop: 8 }}>{nextReview ? shortDate(nextReview.date) : "Done"}</div>
          <p className="muted" style={{ fontSize: 13, marginTop: 8 }}>
            {dueReview ? "It's ready now." : nextReview ? `About ${goal.minutesPerDay} minutes.` : "All four reviews are in."}
          </p>
          {dueReview ? (
            <a className="btn btn-ghost btn-sm" href={`/reviews/${dueReview.reviewWeek}`} style={{ marginTop: 14 }}>Week {dueReview.reviewWeek} review</a>
          ) : (
            <Link className="btn btn-ghost btn-sm" href="/reviews" style={{ marginTop: 14 }}>Preview</Link>
          )}
        </article>
      </section>

      {devToolsEnabled() ? (
        <section className="card" style={{ marginTop: 16 }}>
          <div className="mono dim">Dev tools</div>
          <form action={devShiftAction} style={{ display: "flex", gap: 8, marginTop: 12 }}>
            <label className="sr-only" htmlFor="day">Jump to day</label>
            <input id="day" name="day" type="number" min={1} max={30} defaultValue={7} className="input" style={{ width: 96 }} />
            <button className="btn btn-ghost" type="submit">Shift calendar</button>
          </form>
          <form action={devCompleteAction} style={{ marginTop: 8 }}>
            <button className="btn btn-ghost" type="submit">Mark units finished</button>
          </form>
        </section>
      ) : null}
    </main>
  );
}

function TaskCard({
  todayRow,
  rows,
  checked,
  active,
  openCourse,
  minutes,
}: {
  todayRow: { title: string; isRest: boolean; detail: string } | undefined;
  rows: Array<{ label: string; minutes: number }>;
  checked: boolean;
  active: boolean;
  openCourse: string | null;
  minutes: number;
}) {
  return (
    <article className="card">
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span className="mono iris">Today · ~{minutes} min</span>
      </div>
      <h2 className="h2" style={{ marginTop: 10 }}>{todayRow?.title ?? "No block today"}</h2>
      <div style={{ marginTop: 14 }}>
        {rows.map((row) => (
          <div key={row.label} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "10px 0", borderTop: "1px solid var(--line)" }}>
            <span style={{ display: "flex", gap: 10, alignItems: "center" }}>
              <i style={{ width: 16, height: 16, borderRadius: 99, border: "1.5px solid var(--line2)", display: "inline-block" }} />
              {row.label}
            </span>
            <span className="dim">{row.minutes} min</span>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 10, marginTop: 16, flexWrap: "wrap" }}>
        {openCourse ? (
          <a className="btn btn-ghost" href={openCourse} target="_blank" rel="noreferrer">Open course</a>
        ) : null}
        {active && todayRow && !todayRow.isRest && !checked ? (
          <a className="btn btn-primary" href="/check-in">Check in <span className="tag">2 min</span></a>
        ) : null}
        {checked ? <span className="pill">Checked in</span> : null}
        {todayRow?.isRest ? <span className="muted">Rest day. The plan holds your place.</span> : null}
      </div>
    </article>
  );
}

function RoutineNote({ title, minutes, checked }: { title: string; minutes: number; checked: boolean }) {
  return (
    <aside className="note" style={{ transform: "rotate(-1.5deg)", marginTop: 8 }}>
      <div className="h3">Today&apos;s routine</div>
      <ul style={{ marginTop: 12, display: "grid", gap: 8, fontSize: 14.5 }}>
        <li style={{ textDecoration: checked ? "line-through" : undefined, color: checked ? "var(--dim)" : undefined }}>The block · {title}</li>
        <li>{minutes} minutes</li>
        <li>2-minute check-in</li>
      </ul>
    </aside>
  );
}

function Coin({ compact }: { compact?: boolean }) {
  return (
    <div className="coin" style={{ position: "absolute", right: compact ? 12 : 28, top: compact ? 10 : 24, width: compact ? 64 : 92, height: compact ? 64 : 92 }}>
      <div>
        <b style={{ fontSize: compact ? 16 : 26 }}>+$40</b>
        <small>refund</small>
      </div>
    </div>
  );
}
