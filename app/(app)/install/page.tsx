import { InstallHelp } from "@/components/install-help";

export const dynamic = "force-dynamic";

export default function InstallPage() {
  return (
    <main id="content" className="main" style={{ display: "grid", gap: 16, maxWidth: 760 }}>
      <p className="mono dim">Install</p>
      <h1 className="h1">Keep FinishLine one click away.</h1>
      <p className="muted">It runs as an app. Today stays available offline, and a check-in you start offline waits until you&apos;re back.</p>
      <InstallHelp />
      <article className="card" id="ios">
        <h2 className="h3">iPhone and iPad</h2>
        <ol className="muted" style={{ marginTop: 10, paddingLeft: 18, display: "grid", gap: 6 }}>
          <li>Open FinishLine in Safari.</li>
          <li>Tap Share.</li>
          <li>Tap Add to Home Screen.</li>
        </ol>
      </article>
      <article className="card" id="android">
        <h2 className="h3">Android</h2>
        <ol className="muted" style={{ marginTop: 10, paddingLeft: 18, display: "grid", gap: 6 }}>
          <li>Open FinishLine in Chrome.</li>
          <li>Tap the menu.</li>
          <li>Tap Install app, or Add to Home screen.</li>
        </ol>
      </article>
      <article className="card" id="desktop">
        <h2 className="h3">Desktop Chrome or Edge</h2>
        <ol className="muted" style={{ marginTop: 10, paddingLeft: 18, display: "grid", gap: 6 }}>
          <li>Click the install icon at the right of the address bar.</li>
          <li>Choose Install.</li>
          <li>Open FinishLine from the dock, taskbar, or Start menu.</li>
        </ol>
        <p className="muted" style={{ marginTop: 10 }}>
          No icon? In Chrome, open the menu, then Cast, save, and share, then Install page as app. In Edge, open the menu, then Apps, then Install this site as an app.
        </p>
      </article>
    </main>
  );
}
