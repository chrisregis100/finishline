import { money, REFUND_CENTS } from "@/lib/config";
import { firstName } from "@/lib/config";
import { currentGoal, goalFacts, refundFor } from "@/lib/data";
import { requireUser } from "@/lib/session";
import { redirect } from "next/navigation";

export const dynamic = "force-dynamic";

export default async function FinishPage() {
  const user = await requireUser();
  const goal = await currentGoal(user.id);
  if (!goal) redirect("/today");
  const request = await refundFor(goal.id);
  const decision = goalFacts(goal, request);
  const finished = goal.status === "finished" && decision.eligible;
  const radius = 86;
  const circumference = 2 * Math.PI * radius;
  const ratio = goal.totalUnits === 0 ? 0 : Math.min(1, goal.unitsDone / goal.totalUnits);
  return (
    <main id="content" className="main" style={{ display: "grid", justifyItems: "center", textAlign: "center" }}>
      {finished || goal.status === "finished" ? (
        <>
          <h1 className="h1">You finished it, {firstName(user.name)}.</h1>
          <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true" style={{ marginTop: 24 }}>
            <circle cx="110" cy="110" r={radius} fill="none" stroke="#E7E6EF" strokeWidth="14" />
            <circle
              cx="110"
              cy="110"
              r={radius}
              fill="none"
              stroke="#6D4AFF"
              strokeWidth="14"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={circumference * (1 - ratio)}
              transform="rotate(-90 110 110)"
            />
            <text x="110" y="108" textAnchor="middle" fontSize="42" fontWeight="700" fill="#121218">{goal.unitsDone}</text>
            <text x="110" y="132" textAnchor="middle" fontSize="16" fill="#8A8B99">/ {goal.totalUnits}</text>
          </svg>
          <p className="muted" style={{ marginTop: 8 }}>{goal.title}</p>
          <aside className="note" style={{ marginTop: 22, textAlign: "left", maxWidth: 360 }}>
            <div className="display" style={{ fontSize: 22, fontWeight: 700 }}>From “I should” to “I did.”</div>
          </aside>
          <article className="card" style={{ marginTop: 18, textAlign: "left", width: "min(420px, 100%)" }}>
            <div className="mono gold">Your {money(REFUND_CENTS)} is ready to request</div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 16 }}><span>Paid</span><b>{money(goal.amountCents)}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}><span>Refund</span><b>−{money(REFUND_CENTS)}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8, paddingTop: 10, borderTop: "1px dashed var(--line2)" }}>
              <span>After your refund</span><b>{money(goal.amountCents - REFUND_CENTS)}</b>
            </div>
            {request ? (
              <p style={{ marginTop: 16 }}>Refund {request.status}.</p>
            ) : (
              <a className="btn btn-gold" href="/refund" style={{ marginTop: 18, width: "100%" }}>Request {money(REFUND_CENTS)} back</a>
            )}
          </article>
        </>
      ) : goal.status === "unfinished" ? (
        <>
          <h1 className="h1">Not finished. Not wasted.</h1>
          <p className="muted" style={{ marginTop: 10, maxWidth: 460 }}>You made it through {goal.unitsDone} of {goal.totalUnits} {goal.unitLabel}. The course is still yours.</p>
          <article className="card" style={{ marginTop: 18, textAlign: "left", width: "min(420px, 100%)" }}>
            <div className="mono">The outcome</div>
            <p style={{ marginTop: 10 }}>We keep the {money(goal.amountCents)}.</p>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14 }}><span>Paid</span><b>{money(goal.amountCents)}</b></div>
            <div style={{ display: "flex", justifyContent: "space-between", marginTop: 8 }}><span>Refund</span><b>$0</b></div>
            <p className="muted" style={{ marginTop: 12 }}>{"reason" in decision ? decision.reason : `The goal was all ${goal.totalUnits} ${goal.unitLabel}. You reached ${goal.unitsDone}. There's no $40 refund this time.`}</p>
          </article>
          <a className="btn btn-primary" href="/goal/new" style={{ marginTop: 20 }}>Schedule a new goal <span className="tag">$79</span></a>
          <a className="btn btn-ghost" href="/plan" style={{ marginTop: 10 }}>See what&apos;s left</a>
        </>
      ) : (
        <>
          <h1 className="h1">The finish line isn&apos;t here yet.</h1>
          <p className="muted" style={{ marginTop: 10 }}>Keep the daily block. This page opens when the units are done or the end date passes.</p>
          <a className="btn btn-ghost" href="/today" style={{ marginTop: 18 }}>Back to today</a>
        </>
      )}
    </main>
  );
}
