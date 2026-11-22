"use client";

import { useFormStatus } from "react-dom";
import { cn } from "@/lib/cn";

export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  variant = "primary",
  className,
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "gold" | "ghost" | "danger";
  className?: string;
}) {
  const { pending } = useFormStatus();
  const styles = {
    primary: "btn btn-primary",
    gold: "btn btn-gold",
    ghost: "btn btn-ghost",
    danger: "btn btn-danger",
  }[variant];
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(styles, className)}
      style={{ width: "100%" }}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
