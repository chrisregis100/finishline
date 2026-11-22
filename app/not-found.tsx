import Link from "next/link";
import { Wordmark } from "@/components/logo";

export default function NotFound() {
  return (
    <main id="content" className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4">
      <Wordmark />
      <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">404</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">That page isn&apos;t on the plan.</h1>
      <Link className="mt-4 font-semibold text-violet-ink" href="/">Back to FinishLine</Link>
    </main>
  );
}
