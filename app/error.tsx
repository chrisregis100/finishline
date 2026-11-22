"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(480px, 100%)" }}>
        <p className="mono" style={{ color: "var(--danger)" }}>Something broke</p>
        <h1 className="h1" style={{ marginTop: 8 }}>The page didn&apos;t load.</h1>
        <button type="button" onClick={() => reset()} className="btn btn-primary" style={{ marginTop: 20 }}>
          Try again
        </button>
      </div>
    </main>
  );
}
