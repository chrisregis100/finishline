export default function Loading() {
  return (
    <main className="mx-auto grid min-h-dvh max-w-xl content-center gap-3 px-4" aria-busy="true" aria-live="polite">
      <div className="h-4 w-24 animate-pulse rounded bg-[#E7E7F0]" />
      <div className="h-10 w-2/3 animate-pulse rounded bg-[#E7E7F0]" />
      <div className="h-32 animate-pulse rounded-[22px] bg-white" />
    </main>
  );
}
