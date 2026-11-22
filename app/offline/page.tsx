"use client";

import { useEffect, useState } from "react";
import { readSnapshot, type TodaySnapshot } from "@/lib/browser/offline";

export default function OfflinePage() {
  const [snapshot, setSnapshot] = useState<TodaySnapshot | null>(null);
  useEffect(() => {
    void readSnapshot().then(setSnapshot);
  }, []);
  return (
    <main id="content" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(480px, 100%)" }}>
        <p className="banner off" role="status">You&apos;re offline. Today&apos;s plan is saved on this device. A check-in waits until you&apos;re back.</p>
        <h1 className="h1" style={{ marginTop: 16 }}>{snapshot?.title ?? "You're offline."}</h1>
        {snapshot ? (
          <article className="card" style={{ marginTop: 16 }}>
            <p className="mono dim">{snapshot.dayLabel}</p>
            <p className="h3" style={{ marginTop: 8 }}>{snapshot.task}</p>
            <p className="muted" style={{ marginTop: 6 }}>{snapshot.detail}</p>
            <p style={{ marginTop: 12 }}>{snapshot.unitsDone} of {snapshot.totalUnits} {snapshot.unitLabel}</p>
            <p className="dim" style={{ marginTop: 8 }}>Queued check-ins sync when the connection returns.</p>
          </article>
        ) : (
          <p className="muted" style={{ marginTop: 12 }}>Today will show here after you&apos;ve opened it once while online.</p>
        )}
      </div>
    </main>
  );
}
