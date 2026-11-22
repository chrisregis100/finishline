"use client";

import { useEffect, useState } from "react";
import { removeQueued, readQueue } from "@/lib/browser/offline";

export function PwaRegister() {
  useEffect(() => {
    if (!("serviceWorker" in navigator)) return;
    void navigator.serviceWorker.register("/sw.js");
  }, []);
  return null;
}

export function SyncQueue() {
  const [note, setNote] = useState<string | null>(null);
  useEffect(() => {
    let stop = false;
    async function flush() {
      if (!navigator.onLine) {
        const queued = await readQueue();
        if (!stop && queued.length) setNote(`${queued.length} check-in${queued.length === 1 ? "" : "s"} queued until you're online.`);
        return;
      }
      const queued = await readQueue();
      if (!queued.length) {
        if (!stop) setNote(null);
        return;
      }
      for (const item of queued) {
        const response = await fetch("/api/check-ins", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });
        if (response.ok || response.status === 409) await removeQueued(item.clientId);
      }
      if (!stop) setNote("Queued check-ins synced.");
    }
    void flush();
    window.addEventListener("online", flush);
    return () => {
      stop = true;
      window.removeEventListener("online", flush);
    };
  }, []);
  if (!note) return null;
  return <p className="mx-4 mt-3 rounded-2xl bg-[#F4F0FF] px-3 py-2 text-sm text-violet-ink lg:mx-0" role="status">{note}</p>;
}
