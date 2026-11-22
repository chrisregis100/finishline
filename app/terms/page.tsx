import { Wordmark } from "@/components/logo";

export default function TermsPage() {
  return (
    <main id="content" className="mx-auto max-w-2xl px-4 py-12">
      <Wordmark />
      <p className="mt-8 inline-flex rounded-full bg-[#FFF6DF] px-3 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-gold-ink">Placeholder</p>
      <h1 className="mt-4 font-display text-4xl font-semibold">Terms of use</h1>
      <p className="mt-4 leading-7 text-muted">
        This page is a placeholder, not a legal agreement. Before anyone is charged in production, replace it with terms reviewed by counsel. The product intent is: $79 for one 30-day month, a $40 refund only after you finish the units you set and a review approves the request, and no refund if you delete the account while a month is open.
      </p>
    </main>
  );
}
