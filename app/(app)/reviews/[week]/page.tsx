import { JourneyPath } from "@/components/journey-path";
import { ReviewForm } from "@/components/review-form";
import { civilToday } from "@/lib/domain/dates";
import { checkInsFor, currentGoal, planFor, reviewsFor } from "@/lib/data";
import { monthEnd } from "@/lib/domain/snapshot";
import { reviewWindow, shortDate, unitNoun } from "@/lib/present";
import { requireUser } from "@/lib/session";
import { notFound, redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function WeekPage({
  params,
  searchParams,
}: {
  params: Promise<{ week: string }>;
  searchParams: Promise<{ saved?: string }>;
}) {
  const user = await requireUser();
  const { week: raw } = await params;
  const week = Number(raw);
  if (![1, 2, 3, 4].includes(week)) notFound();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/today");
  const days = await planFor(goal.id);
  const marker = days.find((day) => day.reviewWeek === week);
  if (!marker) notFound();
  const today = civilToday(goal.timezone);
  if (marker.date > today) redirect("/reviews");
  const saved = (await reviewsFor(goal.id)).find((review) => review.weekNumber === week);
  const query = await searchParams;
  const window = reviewWindow(week);
  const slice = days.filter((day) => day.dayNumber >= window.start && day.dayNumber <= window.end);
  const logs = await checkInsFor(goal.id);
  const logged = new Set(logs.map((log) => log.planDayId));
  const doneDays = slice.filter((day) => !day.isRest && logged.has(day.id)).length;
  const workDays = slice.filter((day) => !day.isRest).length;
  const next = days.filter((day) => day.dayNumber > window.end && !day.isRest);
  const nextStart = next.find((day) => day.unitStart !== null)?.unitStart;
  const nextEnd = [...next].reverse().find((day) => day.unitEnd !== null)?.unitEnd;
  const pace = saved?.pace ?? "on";
  const headline = pace === "behind" ? `Week ${week}: you're behind.` : pace === "ahead" ? `Week ${week}: you're ahead.` : `Week ${week}: you're on pace.`;

  return (
    <main id="content" className="main">
      <div className="mono dim">Weekly review</div>
      <h1 className="h1" style={{ marginTop: 6 }}>{headline}</h1>
      {query.saved ? <p role="status" style={{ marginTop: 12, fontWeight: 700, color: "var(--ok)" }}>Review saved.</p> : null}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7,1fr)", gap: 8, marginTop: 22 }} className="desk">
        {slice.map((day) => (
          <div key={day.id} className={`day ${logged.has(day.id) ? "done" : ""} ${day.date === today ? "today" : ""}`}>
            <div className="mono dim">{shortDate(day.date)}</div>
            <div style={{ fontWeight: 700, fontSize: 13 }}>{day.isRest ? "Rest" : day.title}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr .9fr", gap: 16, marginTop: 18 }} className="desk">
        <div className="card" style={{ position: "relative", overflow: "hidden", minHeight: 210, padding: 0 }}>
          <JourneyPath d="M40 170 C 200 170 260 110 410 120 S 640 170 770 80" today={marker.dayNumber} width={820} height={210} />
          <div style={{ position: "absolute", left: 26, top: 22 }}>
            <div className="mono dim">Day {marker.dayNumber} of 30</div>
            <div style={{ fontWeight: 700 }}>{doneDays} of {workDays} work days. {goal.unitsDone} of {goal.totalUnits} {unitNoun(goal.unitLabel, goal.totalUnits)}.</div>
          </div>
          <div className="mono gold" style={{ position: "absolute", right: 26, top: 24 }}>{shortDate(monthEnd(goal.startDate))} · +$40</div>
        </div>
        <div style={{ display: "grid", gap: 16 }}>
          <div className="card">
            <div className="mono dim">Next week</div>
            <div className="h2" style={{ marginTop: 8 }}>
              Week {Math.min(4, week + 1)}
              {nextStart && nextEnd ? ` · ${unitNoun(goal.unitLabel, 2)} ${nextStart}–${nextEnd}` : ""}
            </div>
            <p className="muted" style={{ fontSize: 14, marginTop: 4 }}>{goal.minutesPerDay} min a day</p>
            {saved ? (
              <p style={{ marginTop: 14 }}>{saved.summary}</p>
            ) : (
              <div style={{ marginTop: 16 }}>
                <ReviewForm week={week} />
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="mob" style={{ marginTop: 16 }}>
        {query.saved ? null : saved ? <p>{saved.summary}</p> : <ReviewForm week={week} />}
      </div>
    </main>
  );
}
