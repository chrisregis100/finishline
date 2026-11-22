"use client";

import { useActionState } from "react";
import type { FormState } from "@/lib/actions";

export function useForm(action: (state: FormState, formData: FormData) => Promise<FormState>) {
  return useActionState(action, { ok: false });
}

export function FormError({ state }: { state: FormState }) {
  if (!state.message) return null;
  return (
    <p role="status" className={state.ok ? "text-sm text-ok" : "text-sm font-medium text-danger"}>
      {state.message}
    </p>
  );
}
