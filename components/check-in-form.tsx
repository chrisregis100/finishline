"use client";

import { useMemo, useState } from "react";
import { checkInAction } from "@/lib/actions";
import { enqueueCheckIn } from "@/lib/browser/offline";
import { inputClass } from "./ui";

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
      <div className="grid gap-4" data-testid="coach-reply">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-ink">Coach</p>
        <p className="rounded-[22px] border border-line bg-white p-5 text-lg leading-8">{reply}</p>
        <a href="/today" className="inline-flex h-12 items-center justify-center rounded-[14px] bg-violet-deep font-semibold text-white">
          Back to today
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-4">
      <fieldset>
        <legend className="sr-only">How did the block go?</legend>
        <div className="grid gap-2">
          {(
            [
              ["done", "Done", "I finished today's block."],
              ["partly", "Partly", "I did some of it."],
              ["missed", "Missed", "I didn't get to it."],
            ] as const
          ).map(([value, label, hint]) => (
            <label key={value} className="choice">
              <input className="sr-only" type="radio" name="outcome" value={value} checked={outcome === value} onChange={() => setOutcome(value)} data-testid={`outcome-${value}`} />
              <span className="font-semibold">{label}</span>
              <span className="text-sm text-muted">{hint}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="note">
        Anything the coach should know?
        <textarea id="note" value={note} onChange={(event) => setNote(event.target.value)} maxLength={500} className={`${inputClass} h-28 py-3`} data-testid="check-in-note" />
      </label>
      {error ? <p className="text-sm font-medium text-danger">{error}</p> : null}
      {message ? <p className="text-sm text-ok" role="status">{message}</p> : null}
      <button type="submit" disabled={pending} data-testid="check-in-submit" className="inline-flex h-12 items-center justify-center rounded-[14px] bg-violet-deep font-semibold text-white disabled:opacity-60">
        {pending ? "Saving…" : "Save check-in"}
      </button>
    </form>
  );
}
