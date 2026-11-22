import { InstallHelp } from "@/components/install-help";

export const dynamic = "force-dynamic";

export default function InstallPage() {
  return (
    <main id="content" className="main" style={{ display: "grid", gap: 16, maxWidth: 720 }}>
      <p className="mono dim">Install</p>
      <h1 className="h1">Add FinishLine to your home screen.</h1>
      <p className="muted">It runs as an app. Today stays available offline, and a check-in you start offline waits until you&apos;re back.</p>
      <InstallHelp />
      <article className="card">
        <h2 className="h3">iPhone and iPad</h2>
        <ol style={{ marginTop: 10, paddingLeft: 18 }} className="muted">
          <li>Open FinishLine in Safari.</li>
          <li>Tap Share.</li>
          <li>Tap Add to Home Screen.</li>
        </ol>
      </article>
      <article className="card">
        <h2 className="h3">Android</h2>
        <ol style={{ marginTop: 10, paddingLeft: 18 }} className="muted">
          <li>Open FinishLine in Chrome.</li>
          <li>Tap the menu.</li>
          <li>Tap Install app, or Add to Home screen.</li>
        </ol>
      </article>
      <article className="card">
        <h2 className="h3">Desktop</h2>
        <p className="muted" style={{ marginTop: 8 }}>In Chrome or Edge, use the install icon in the address bar. FinishLine opens in its own window.</p>
      </article>
    </main>
  );
}
