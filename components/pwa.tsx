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
        if (!stop) {
          setNote(
            queued.length
              ? "Offline. Your check-in is saved and waiting to send."
              : "You're offline. Today's plan is saved on this device. Check in anyway — it sends when you're back.",
          );
        }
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
      if (!stop) setNote("Back online. Check-in sent.");
    }
    void flush();
    window.addEventListener("online", flush);
    window.addEventListener("offline", flush);
    return () => {
      stop = true;
      window.removeEventListener("online", flush);
      window.removeEventListener("offline", flush);
    };
  }, []);
  if (!note) return null;
  return (
    <p className={note.startsWith("Back online") ? "banner" : "banner off"} role="status" style={{ margin: "16px 28px 0" }}>
      {note}
    </p>
  );
}
