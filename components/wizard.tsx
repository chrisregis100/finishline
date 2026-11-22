import { Wordmark } from "./logo";
import { signOutAction } from "@/lib/actions";

export function Wizard({ step, title, lede, children }: { step: string; title: string; lede: string; children: React.ReactNode }) {
  return (
    <div className="min-h-dvh">
      <header className="mx-auto flex max-w-xl items-center justify-between px-4 py-4">
        <Wordmark />
        <form action={signOutAction}>
          <button className="rounded-lg px-2 py-1 text-sm font-semibold text-muted" type="submit">Sign out</button>
        </form>
      </header>
      <main id="content" className="mx-auto w-full max-w-xl px-4 pb-16">
        <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-violet-ink">{step}</p>
        <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-muted">{lede}</p>
        <div className="mt-6">{children}</div>
      </main>
    </div>
  );
}
