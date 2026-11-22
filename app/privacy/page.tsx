import { Wordmark } from "@/components/logo";

export default function PrivacyPage() {
  return (
    <main id="content" className="mx-auto max-w-2xl px-4 py-12">
      <Wordmark />
      <p className="mt-8 inline-flex rounded-full bg-[#FFF6DF] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">Placeholder</p>
      <h1 className="mt-4 font-display text-4xl font-semibold">Privacy</h1>
      <p className="mt-4 leading-7 text-muted">
        This page is a placeholder, not a privacy policy. The app stores your account, the goal you name, check-ins, and payment references. It does not sell that data. Replace this page with a real policy before a public launch.
      </p>
    </main>
  );
}
