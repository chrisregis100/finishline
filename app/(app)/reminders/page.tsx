export const dynamic = "force-dynamic";

export default function RemindersPage() {
  return (
    <main id="content" className="main" style={{ display: "grid", placeItems: "center", minHeight: "70dvh" }}>
      <article className="card" style={{ width: "min(440px, 100%)", textAlign: "center" }}>
        <p className="mono iris">6:00 PM</p>
        <h1 className="h1" style={{ marginTop: 10 }}>One nudge a day.</h1>
        <p className="muted" style={{ marginTop: 10 }}>
          At 6:00 PM, for your 2-minute check-in. Plus Sunday&apos;s review. Nothing else.
        </p>
        <p className="muted" style={{ marginTop: 10 }}>
          Web Push is not in this build. Turning this on does not ask the browser for permission and does not send a notification.
        </p>
        <div style={{ display: "grid", gap: 10, marginTop: 22 }}>
          <a className="btn btn-primary" href="/reminders/blocked">Turn on reminders</a>
          <a className="btn btn-ghost" href="/today">Not now</a>
        </div>
      </article>
    </main>
  );
}
