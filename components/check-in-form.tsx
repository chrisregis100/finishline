"use client";

import { useMemo, useState } from "react";
import { checkInAction } from "@/lib/actions";
import { enqueueCheckIn } from "@/lib/browser/offline";

export function CheckInForm() {
  const clientId = useMemo(() => crypto.randomUUID(), []);
  const [outcome, setOutcome] = useState<"done" | "partly" | "missed">("done");
  const [note, setNote] = useState("");
  const [pending, setPending] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [reply, setReply] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPending(true);
    setError(null);
    try {
      if (!navigator.onLine) {
        await enqueueCheckIn({ clientId, outcome, note, createdAt: new Date().toISOString() });
        setMessage("Queued. The coach note arrives when you're back online.");
        return;
      }
      const result = await checkInAction({ outcome, note, clientId });
      if (!result.ok) {
        setError(result.message ?? "Couldn't save the check-in.");
        return;
      }
      setReply(result.reply ?? null);
      setMessage(result.message ?? "Saved.");
    } catch {
      await enqueueCheckIn({ clientId, outcome, note, createdAt: new Date().toISOString() });
      setMessage("We couldn't reach FinishLine. The check-in is queued on this device.");
    } finally {
      setPending(false);
    }
  }

  if (reply) {
    return (
      <div data-testid="coach-reply" style={{ marginTop: 14, display: "grid", gap: 12 }}>
        <p>{reply}</p>
        <a href="/today" className="btn btn-primary">Back to today</a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} style={{ display: "grid", gap: 14, marginTop: 14 }}>
      <fieldset>
        <legend className="sr-only">How did the block go?</legend>
        <div className="qr">
          {(
            [
              ["done", "Done"],
              ["partly", "Partly"],
              ["missed", "Missed"],
            ] as const
          ).map(([value, label]) => (
            <label key={value}>
              <input className="sr-only" type="radio" name="outcome" value={value} checked={outcome === value} onChange={() => setOutcome(value)} data-testid={`outcome-${value}`} />
              <span className={outcome === value ? "on" : undefined}>{label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field" htmlFor="note">
        <span>What made it work today?</span>
        <textarea id="note" value={note} onChange={(event) => setNote(event.target.value)} maxLength={500} className="input" data-testid="check-in-note" />
      </label>
      {error ? <p className="banner err" role="alert">{error}</p> : null}
      {message ? <p role="status">{message}</p> : null}
      <button type="submit" disabled={pending} data-testid="check-in-submit" className="btn btn-primary">
        {pending ? "Saving…" : "Save check-in"}
      </button>
    </form>
  );
}
