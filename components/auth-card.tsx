import { Wordmark } from "./logo";

export function AuthCard({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <main id="content" className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center px-4 py-10">
      <Wordmark />
      <h1 className="mt-8 font-display text-4xl font-semibold tracking-tight">{title}</h1>
      <p className="mt-2 text-muted">{lede}</p>
      <div className="mt-6">{children}</div>
    </main>
  );
}
