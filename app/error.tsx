"use client";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <main id="content" className="mx-auto flex min-h-dvh max-w-lg flex-col justify-center px-4">
      <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-danger">Something broke</p>
      <h1 className="mt-2 font-display text-4xl font-semibold">The page didn&apos;t load.</h1>
      <button type="button" onClick={() => reset()} className="mt-4 h-12 rounded-[14px] bg-violet-deep font-semibold text-white">
        Try again
      </button>
    </main>
  );
}
