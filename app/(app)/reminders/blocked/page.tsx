export const dynamic = "force-dynamic";

export default function RemindersBlockedPage() {
  return (
    <main id="content" className="main" style={{ maxWidth: 640 }}>
      <p className="mono dim">Reminders</p>
      <h1 className="h1" style={{ marginTop: 8 }}>Reminders are blocked.</h1>
      <p className="muted" style={{ marginTop: 10 }}>
        Your browser is not holding a notification permission for FinishLine. This build never asks for one, so there is nothing to allow and nothing is sent.
      </p>
      <ol className="muted" style={{ marginTop: 16, paddingLeft: 18, display: "grid", gap: 8 }}>
        <li>Open the site settings for this address.</li>
        <li>Leave Notifications off until a later build asks.</li>
        <li>Until then, open Today on the days you scheduled.</li>
      </ol>
      <a className="btn btn-ghost" href="/today" style={{ marginTop: 20 }}>Back to today</a>
    </main>
  );
}
