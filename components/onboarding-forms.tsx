"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { generatePlanAction, saveCourseAction, savePaceAction, type FormState } from "@/lib/actions";
import { FormError } from "./form-message";
import { SubmitButton } from "./submit-button";
import { inputClass } from "./ui";

const empty: FormState = { ok: false };
const kinds = [
  ["course", "Course"],
  ["book", "Book"],
  ["program", "Program"],
] as const;
const minutes = [15, 25, 45, 60];
const frequencies = [3, 4, 5, 6, 7];

export function CourseForm({
  defaults,
}: {
  defaults?: { title: string; sourceUrl: string; kind: string; unitLabel: string; totalUnits: number; startingUnits: number };
}) {
  const [state, action] = useActionState(saveCourseAction, empty);
  const [kind, setKind] = useState(defaults?.kind ?? "course");
  const suggested = kind === "book" ? "pages" : kind === "program" ? "sessions" : "lessons";
  return (
    <form action={action} className="grid gap-4">
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="title">
        Title
        <input id="title" name="title" required defaultValue={defaults?.title} className={inputClass} data-testid="course-title" placeholder="Intro to UX Design" />
      </label>
      {state.fieldErrors?.title ? <p className="text-sm text-danger">{state.fieldErrors.title}</p> : null}
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="sourceUrl">
        Link, if you have one
        <input id="sourceUrl" name="sourceUrl" defaultValue={defaults?.sourceUrl} className={inputClass} placeholder="https://" />
      </label>
      <fieldset>
        <legend className="text-sm font-semibold">What is it?</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {kinds.map(([value, label]) => (
            <label key={value} className="chip">
              <input className="sr-only" type="radio" name="kind" value={value} checked={kind === value} onChange={() => setKind(value)} />
              {label}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="unitLabel">
        What do you count?
        <input id="unitLabel" name="unitLabel" required defaultValue={defaults?.unitLabel || suggested} key={suggested} className={inputClass} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="grid gap-1.5 text-sm font-semibold" htmlFor="totalUnits">
          Total units
          <input id="totalUnits" name="totalUnits" type="number" min={1} required defaultValue={defaults?.totalUnits ?? 48} className={inputClass} />
        </label>
        <label className="grid gap-1.5 text-sm font-semibold" htmlFor="startingUnits">
          Already done
          <input id="startingUnits" name="startingUnits" type="number" min={0} required defaultValue={defaults?.startingUnits ?? 0} className={inputClass} />
        </label>
      </div>
      {state.fieldErrors?.startingUnits ? <p className="text-sm text-danger">{state.fieldErrors.startingUnits}</p> : null}
      <FormError state={state} />
      <SubmitButton pendingLabel="Saving…">Continue</SubmitButton>
    </form>
  );
}

export function PaceForm({ today }: { today: string }) {
  const [state, action] = useActionState(savePaceAction, empty);
  const [zone, setZone] = useState("UTC");
  const dateRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    const localToday = new Intl.DateTimeFormat("en-CA", {
      timeZone,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    }).format(new Date());
    /* eslint-disable react-hooks/set-state-in-effect -- timezone exists only in the browser */
    setZone(timeZone);
    /* eslint-enable react-hooks/set-state-in-effect */
    if (dateRef.current && timeZone !== "UTC") dateRef.current.value = localToday;
  }, []);
  return (
    <form action={action} className="grid gap-5">
      <input type="hidden" name="timezone" value={zone} />
      <fieldset>
        <legend className="text-sm font-semibold">Minutes a day</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {minutes.map((value) => (
            <label key={value} className="chip">
              <input className="sr-only" type="radio" name="minutesPerDay" value={value} defaultChecked={value === 25} />
              {value} min
            </label>
          ))}
        </div>
      </fieldset>
      <fieldset>
        <legend className="text-sm font-semibold">Days a week</legend>
        <div className="mt-2 flex flex-wrap gap-2">
          {frequencies.map((value) => (
            <label key={value} className="chip">
              <input className="sr-only" type="radio" name="daysPerWeek" value={value} defaultChecked={value === 5} />
              {value}
            </label>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">3 is Mon/Wed/Fri. 5 is weekdays. 7 is every day.</p>
      </fieldset>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="startDate">
        Start date
        <input ref={dateRef} id="startDate" name="startDate" type="date" required defaultValue={today} className={inputClass} />
      </label>
      <FormError state={state} />
      <SubmitButton pendingLabel="Saving…">Build my plan</SubmitButton>
    </form>
  );
}

export function BuildingStatus({ total, label, minutes }: { total?: number; label?: string; minutes?: number }) {
  const [state, setState] = useState<FormState>({ ok: false });
  const started = useRef(false);
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    let cancel = false;
    void generatePlanAction()
      .then((result) => {
        if (!cancel) setState(result);
      })
      .catch((error: unknown) => {
        const digest = error && typeof error === "object" && "digest" in error ? String((error as { digest?: string }).digest) : "";
        if (digest.startsWith("NEXT_REDIRECT")) return;
        if (!cancel) setState({ ok: false, message: "The plan didn't build. Go back and try the pace step again." });
      });
    return () => {
      cancel = true;
    };
  }, []);
  return (
    <div className="grid gap-3" aria-live="polite">
      {[
        total ? `Counting ${total} ${label ?? "units"}` : "Counting the units you set",
        `Fitting ~${minutes ?? 25} min days`,
        "Placing the weekly reviews",
        "Setting your finish line",
      ].map((step) => (
        <p key={step} className="rounded-2xl border border-line bg-white px-4 py-3 text-sm">{step}</p>
      ))}
      {state.message ? <p className="text-sm text-danger">{state.message}</p> : <p className="text-sm text-muted">This usually takes a moment.</p>}
    </div>
  );
}
