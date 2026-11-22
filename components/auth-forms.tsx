"use client";

import { useActionState } from "react";
import { forgotPasswordAction, resetPasswordAction, signInAction, signUpAction, type FormState } from "@/lib/actions";
import { authClient } from "@/lib/auth-client";
import { FormError } from "./form-message";
import { SubmitButton } from "./submit-button";
import { inputClass } from "./ui";

const empty: FormState = { ok: false };

export function SignInForm({ next, google, notice }: { next?: string; google: boolean; notice?: string }) {
  const [state, action] = useActionState(signInAction, empty);
  return (
    <form action={action} className="grid gap-4" noValidate>
      {notice ? <p className="rounded-2xl bg-[#F4F0FF] px-3 py-2 text-sm text-violet-ink">{notice}</p> : null}
      <input type="hidden" name="next" value={next ?? "/today"} />
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="email">
        Email
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} aria-invalid={Boolean(state.fieldErrors?.email)} aria-describedby={state.fieldErrors?.email ? "email-error" : undefined} />
      </label>
      {state.fieldErrors?.email ? <p id="email-error" className="text-sm text-danger">{state.fieldErrors.email}</p> : null}
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="password">
        Password
        <input id="password" name="password" type="password" autoComplete="current-password" required className={inputClass} />
      </label>
      <FormError state={state} />
      <SubmitButton pendingLabel="Signing in…">Sign in</SubmitButton>
      {google ? (
        <button
          type="button"
          className="h-12 rounded-[14px] border border-line bg-white font-semibold"
          onClick={() => void authClient.signIn.social({ provider: "google", callbackURL: next || "/today" })}
        >
          Continue with Google
        </button>
      ) : (
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">Google sign-in is off until OAuth keys are set.</p>
      )}
    </form>
  );
}

export function SignUpForm({ google }: { google: boolean }) {
  const [state, action] = useActionState(signUpAction, empty);
  return (
    <form action={action} className="grid gap-4" noValidate>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="name">
        Name
        <input id="name" name="name" autoComplete="name" required className={inputClass} data-testid="name" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="email">
        Email
        <input id="email" name="email" type="email" autoComplete="email" required className={inputClass} data-testid="email" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="password">
        Password
        <input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} className={inputClass} data-testid="password" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="confirm">
        Confirm password
        <input id="confirm" name="confirm" type="password" autoComplete="new-password" required className={inputClass} data-testid="confirm" />
      </label>
      {state.fieldErrors?.confirm ? <p className="text-sm text-danger">{state.fieldErrors.confirm}</p> : null}
      {state.fieldErrors?.password ? <p className="text-sm text-danger">{state.fieldErrors.password}</p> : null}
      <FormError state={state} />
      <SubmitButton pendingLabel="Creating account…">Create account</SubmitButton>
      {google ? (
        <button type="button" className="h-12 rounded-[14px] border border-line bg-white font-semibold" onClick={() => void authClient.signIn.social({ provider: "google", callbackURL: "/onboarding" })}>
          Continue with Google
        </button>
      ) : null}
      <p className="text-sm leading-6 text-muted">
        By continuing you agree to the <a className="font-semibold text-violet-ink" href="/terms">Terms</a> and <a className="font-semibold text-violet-ink" href="/privacy">Privacy</a>. Both are clearly labelled placeholders.
      </p>
    </form>
  );
}

export function ForgotForm() {
  const [state, action] = useActionState(forgotPasswordAction, empty);
  if (state.ok || state.devLink) {
    return (
      <div>
        <h2 className="h2">Check your email.</h2>
        <p className="muted" style={{ marginTop: 8 }}>If this environment can send mail, the reset link is on its way. Otherwise use the link below.</p>
        {state.devLink ? <a href={state.devLink} className="btn btn-primary" style={{ marginTop: 16 }}>Open the reset link</a> : null}
      </div>
    );
  }
  return (
    <form action={action} className="grid gap-4">
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="email">
        Email
        <input id="email" name="email" type="email" required autoComplete="email" className={inputClass} />
      </label>
      <FormError state={state} />
      {state.devLink ? (
        <a href={state.devLink} className="break-all text-sm font-semibold text-violet-ink">
          Open the reset link
        </a>
      ) : null}
      <SubmitButton pendingLabel="Sending…">Send reset link</SubmitButton>
    </form>
  );
}

export function ResetForm({ token }: { token: string }) {
  const [state, action] = useActionState(resetPasswordAction, empty);
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="token" value={token} />
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="password">
        New password
        <input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className={inputClass} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold" htmlFor="confirm">
        Confirm password
        <input id="confirm" name="confirm" type="password" required autoComplete="new-password" className={inputClass} />
      </label>
      <FormError state={state} />
      <SubmitButton pendingLabel="Updating…">Update password</SubmitButton>
    </form>
  );
}
