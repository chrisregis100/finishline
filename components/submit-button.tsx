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
    primary: "bg-violet-deep text-white hover:bg-violet-ink",
    gold: "bg-gold text-[#3A2500]",
    ghost: "border border-line bg-white text-ink",
    danger: "bg-danger text-white",
  }[variant];
  return (
    <button
      type="submit"
      disabled={pending}
      className={cn(
        "inline-flex h-12 w-full items-center justify-center rounded-[14px] px-4 text-[15px] font-semibold disabled:opacity-60",
        styles,
        className,
      )}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}
