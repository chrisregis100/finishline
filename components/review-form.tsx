"use client";

import { useActionState, useState } from "react";
import { refundAction, reviewAction, type FormState } from "@/lib/actions";
import { FormError } from "./form-message";
import { SubmitButton } from "./submit-button";

const empty: FormState = { ok: false };

export function ReviewForm({ week }: { week: number }) {
  const [state, action] = useActionState(reviewAction, empty);
  const [decision, setDecision] = useState<"keep" | "adjust">("keep");
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="week" value={week} />
      <fieldset>
        <legend className="text-sm font-semibold">What should the rest of the month do?</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          <label className="choice">
            <input className="sr-only" type="radio" name="decision" value="keep" checked={decision === "keep"} onChange={() => setDecision("keep")} />
            <span className="font-semibold">Keep this plan</span>
            <span className="text-sm text-muted">Same minutes, same days.</span>
          </label>
          <label className="choice">
            <input className="sr-only" type="radio" name="decision" value="adjust" checked={decision === "adjust"} onChange={() => setDecision("adjust")} />
            <span className="font-semibold">Adjust the pace</span>
            <span className="text-sm text-muted">Redraw the days still ahead.</span>
          </label>
        </div>
      </fieldset>
      {decision === "adjust" ? (
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm font-semibold" htmlFor="minutesPerDay">
            Minutes
            <select id="minutesPerDay" name="minutesPerDay" className="h-12 rounded-xl border border-line bg-white px-3" defaultValue="25">
              {[15, 25, 45, 60].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
          <label className="grid gap-1 text-sm font-semibold" htmlFor="daysPerWeek">
            Days a week
            <select id="daysPerWeek" name="daysPerWeek" className="h-12 rounded-xl border border-line bg-white px-3" defaultValue="5">
              {[3, 4, 5, 6, 7].map((value) => <option key={value} value={value}>{value}</option>)}
            </select>
          </label>
        </div>
      ) : null}
      <FormError state={state} />
      <SubmitButton>{decision === "keep" ? "Keep the plan" : "Adjust and save"}</SubmitButton>
    </form>
  );
}

export function RefundForm({ amount }: { amount: string }) {
  const [state, action] = useActionState(refundAction, empty);
  return (
    <form action={action} className="grid gap-3">
      <label className="grid gap-1 text-sm font-semibold" htmlFor="note">
        Note for the review, optional
        <textarea id="note" name="note" className="min-h-28 rounded-xl border border-line p-3" />
      </label>
      <FormError state={state} />
      <SubmitButton variant="gold" pendingLabel="Sending…">Request {amount} back</SubmitButton>
    </form>
  );
}
