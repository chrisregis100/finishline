"use client";

import { useActionState, useState } from "react";
import {
  deleteAccountAction,
  updateAvatarAction,
  updateEmailAction,
  updatePasswordAction,
  updateProfileAction,
  type FormState,
} from "@/lib/actions";
import { FormError } from "./form-message";
import { SubmitButton } from "./submit-button";
import { Card, Mono } from "./ui";
import { inputClass } from "./ui";

const empty: FormState = { ok: false };

export function ProfileForms({ name, email }: { name: string; email: string }) {
  return (
    <div className="grid gap-4">
      <NameForm name={name} />
      <EmailForm email={email} />
      <PasswordForm />
      <PhotoForm />
      <Card>
        <Mono>Reminders</Mono>
        <h2 className="mt-1 font-semibold">Daily check-in reminders</h2>
        <p className="mt-2 text-sm leading-6 text-muted">
          Web Push is not part of this build. There is no permission prompt and no reminder is sent. Open Today on the days you scheduled.
        </p>
      </Card>
      <DeleteForm />
    </div>
  );
}

function NameForm({ name }: { name: string }) {
  const [state, action] = useActionState(updateProfileAction, empty);
  return (
    <Card>
      <form action={action} className="grid gap-3">
        <label className="grid gap-1 text-sm font-semibold" htmlFor="name">Name<input id="name" name="name" defaultValue={name} className={inputClass} /></label>
        <FormError state={state} />
        <SubmitButton>Save name</SubmitButton>
      </form>
    </Card>
  );
}

function EmailForm({ email }: { email: string }) {
  const [state, action] = useActionState(updateEmailAction, empty);
  return (
    <Card>
      <form action={action} className="grid gap-3">
        <input type="hidden" name="currentEmail" value={email} />
        <label className="grid gap-1 text-sm font-semibold" htmlFor="email">Email<input id="email" name="email" type="email" defaultValue={email} className={inputClass} /></label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="email-password">Current password<input id="email-password" name="password" type="password" autoComplete="current-password" className={inputClass} /></label>
        <FormError state={state} />
        <SubmitButton>Update email</SubmitButton>
      </form>
    </Card>
  );
}

function PasswordForm() {
  const [state, action] = useActionState(updatePasswordAction, empty);
  return (
    <Card>
      <form action={action} className="grid gap-3">
        <label className="grid gap-1 text-sm font-semibold" htmlFor="currentPassword">Current password<input id="currentPassword" name="currentPassword" type="password" autoComplete="current-password" className={inputClass} /></label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="newPassword">New password<input id="newPassword" name="newPassword" type="password" autoComplete="new-password" className={inputClass} /></label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="confirm">Confirm<input id="confirm" name="confirm" type="password" autoComplete="new-password" className={inputClass} /></label>
        <FormError state={state} />
        <SubmitButton>Update password</SubmitButton>
      </form>
    </Card>
  );
}

function PhotoForm() {
  const [state, action] = useActionState(updateAvatarAction, empty);
  const [dataUrl, setDataUrl] = useState("");
  return (
    <Card>
      <form action={action} className="grid gap-3">
        <label className="grid gap-1 text-sm font-semibold" htmlFor="photo">
          Profile photo
          <input
            id="photo"
            type="file"
            accept="image/png,image/jpeg,image/webp"
            className="text-sm"
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (!file) return;
              const reader = new FileReader();
              reader.onload = () => setDataUrl(String(reader.result ?? ""));
              reader.readAsDataURL(file);
            }}
          />
        </label>
        <input type="hidden" name="dataUrl" value={dataUrl} />
        {dataUrl ? <img src={dataUrl} alt="Preview of your new profile photo" className="h-16 w-16 rounded-full object-cover" /> : null}
        <FormError state={state} />
        <SubmitButton>Save photo</SubmitButton>
      </form>
    </Card>
  );
}

function DeleteForm() {
  const [state, action] = useActionState(deleteAccountAction, empty);
  return (
    <Card>
      <Mono>Danger</Mono>
      <h2 className="mt-1 font-semibold">Delete account</h2>
      <p className="mt-2 text-sm leading-6 text-danger">
        If a month is still open, deleting your account ends it immediately. The $79 is not refunded. This cannot be undone.
      </p>
      <form action={action} className="mt-3 grid gap-3">
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" name="understand" value="yes" className="mt-1" />
          I understand an open month ends with no refund.
        </label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="delete-password">Password<input id="delete-password" name="password" type="password" className={inputClass} /></label>
        <label className="grid gap-1 text-sm font-semibold" htmlFor="delete-confirm">Type DELETE<input id="delete-confirm" name="confirm" className={inputClass} /></label>
        <FormError state={state} />
        <SubmitButton variant="danger" pendingLabel="Deleting…">Delete account</SubmitButton>
      </form>
    </Card>
  );
}
