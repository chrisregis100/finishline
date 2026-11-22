"use client";

import { useEffect, useState } from "react";
import { readSnapshot, type TodaySnapshot } from "@/lib/browser/offline";

export default function OfflinePage() {
  const [snapshot, setSnapshot] = useState<TodaySnapshot | null>(null);
  useEffect(() => {
    void readSnapshot().then(setSnapshot);
  }, []);
  return (
    <main id="content" className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">Offline</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">{snapshot?.title ?? "You're offline"}</h1>
      {snapshot ? (
        <div className="mt-4 rounded-[22px] border border-line bg-white p-5">
          <p className="font-mono text-[11px] uppercase text-muted">{snapshot.dayLabel}</p>
          <p className="mt-2 text-xl font-semibold">{snapshot.task}</p>
          <p className="mt-1 text-sm text-muted">{snapshot.detail}</p>
          <p className="mt-3 text-sm">{snapshot.unitsDone} of {snapshot.totalUnits} {snapshot.unitLabel}</p>
        </div>
      ) : (
        <p className="mt-3 text-muted">Today will show here after you&apos;ve opened it once while online. A check-in you queued will sync when the connection returns.</p>
      )}
    </main>
  );
}
