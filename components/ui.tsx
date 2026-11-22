import { cn } from "@/lib/cn";

export function Mono({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-muted", className)}>
      {children}
    </p>
  );
}

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <section className={cn("rounded-[22px] border border-line bg-card p-5 shadow-[0_12px_40px_rgba(70,50,140,0.05)]", className)}>
      {children}
    </section>
  );
}

export function Button({
  children,
  variant = "primary",
  className,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "gold" | "ghost" | "danger" }) {
  const styles = {
    primary: "bg-violet-deep text-white hover:bg-violet-ink",
    gold: "bg-gold text-[#3A2500] hover:brightness-95",
    ghost: "border border-line bg-white text-ink hover:bg-bg",
    danger: "bg-danger text-white hover:brightness-95",
  }[variant];
  return (
    <button
      className={cn(
        "inline-flex h-12 items-center justify-center rounded-[14px] px-4 text-[15px] font-semibold disabled:cursor-not-allowed disabled:opacity-60",
        styles,
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
}

export function Field({
  label,
  name,
  error,
  hint,
  children,
}: {
  label: string;
  name: string;
  error?: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid gap-1.5">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      {children}
      {hint ? <p className="text-sm text-muted">{hint}</p> : null}
      {error ? (
        <p id={`${name}-error`} className="text-sm font-medium text-danger">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export const inputClass =
  "h-12 w-full rounded-xl border border-line bg-white px-3 text-base outline-none placeholder:text-muted/70";

export function Banner({
  tone = "info",
  children,
}: {
  tone?: "info" | "gold" | "danger" | "ok";
  children: React.ReactNode;
}) {
  const styles = {
    info: "border-line bg-white text-ink",
    gold: "border-[#F0D48A] bg-[#FFF8E8] text-[#3A2500]",
    danger: "border-[#F0C7C7] bg-[#FFF1F1] text-danger",
    ok: "border-[#CDEADB] bg-[#F1FBF6] text-ok",
  }[tone];
  return (
    <div role="status" className={`rounded-2xl border px-4 py-3 text-sm leading-6 ${styles}`}>
      {children}
    </div>
  );
}
