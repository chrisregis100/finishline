"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(480px, 100%)" }}>
        <p className="mono" style={{ color: "var(--danger)" }}>Something broke</p>
        <h1 className="h1" style={{ marginTop: 8 }}>Something went wrong.</h1>
        <p className="muted" style={{ marginTop: 8 }}>Not you — us. Try again, or return to Today.</p>
        <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
          <button type="button" onClick={() => reset()} className="btn btn-primary">Try again</button>
          <a className="btn btn-ghost" href="/today">Go to Today</a>
        </div>
      </div>
    </main>
  );
}
