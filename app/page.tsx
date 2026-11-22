import { JourneyArt } from "@/components/journey";
import { Wordmark } from "@/components/logo";
import { money, PRICE_CENTS, REFUND_CENTS } from "@/lib/config";

const steps = [
  { n: "01", title: "Name the thing", body: "A course, a book, or a program you already own. Tell us what's left." },
  { n: "02", title: "Get a 30-day plan", body: "Daily blocks sized to your minutes and the days you can actually show up." },
  { n: "03", title: "Check in for two minutes", body: "Done, partly, or missed. A short coach note, then the plan rebalances." },
  { n: "04", title: "Review each week", body: "See if you're on pace. Keep the plan, or change the time and we'll redraw the rest." },
];

const faqs = [
  {
    q: "Is this a subscription?",
    a: "No. $79 is one month, for one thing. When it ends you can schedule another month, also eligible for $40 back, or stop.",
  },
  {
    q: "When does the $40 come back?",
    a: "If you finish the units you set, you request it. We review the month and send $40 to the original payment method. If you don't finish, the $79 stays.",
  },
  {
    q: "What if I miss days?",
    a: "The plan moves the remaining units onto the days you have left. Missing a day doesn't end the month. Not finishing does.",
  },
  {
    q: "What counts as finished?",
    a: "You complete the lessons, pages, or sessions you named at the start. That's the line.",
  },
  {
    q: "Can I delete my account mid-month?",
    a: "Yes. Deleting the account ends the month immediately, and the $79 is not refunded.",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-dvh">
      <header className="sticky top-0 z-20 border-b border-line/80 bg-[#F7F7FB]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Wordmark />
          <nav className="hidden items-center gap-6 text-sm font-medium text-muted lg:flex" aria-label="Page">
            <a href="#how" className="rounded-md hover:text-ink">How it works</a>
            <a href="#deal" className="rounded-md hover:text-ink">The deal</a>
            <a href="#questions" className="rounded-md hover:text-ink">Questions</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href="/sign-in" className="rounded-xl px-3 py-2 text-sm font-semibold">Sign in</a>
            <a href="/sign-up" className="inline-flex h-11 items-center rounded-[14px] bg-violet-deep px-4 text-sm font-semibold text-white">
              Start a month
            </a>
          </div>
        </div>
      </header>
      <main id="content">
        <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-violet-ink">
              30 days · {money(PRICE_CENTS)} · {money(REFUND_CENTS)} back if you finish
            </p>
            <h1 className="mt-4 font-display text-5xl font-semibold leading-[0.98] tracking-tight sm:text-6xl">
              Finish the course you already paid for.
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted">
              FinishLine is a 30-day accountability month for one course, book, or program you already own.
              A plan built for that specific thing. A two-minute check-in each work day. A weekly look at the pace.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a href="/sign-up" className="inline-flex h-12 items-center justify-center rounded-[14px] bg-violet-deep px-5 font-semibold text-white">
                Start your month
              </a>
              <a href="#deal" className="inline-flex h-12 items-center justify-center rounded-[14px] border border-line bg-white px-5 font-semibold">
                See the {money(PRICE_CENTS)} deal
              </a>
            </div>
            <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
              No subscription · One thing · Prices in USD
            </p>
          </div>
          <JourneyArt />
        </section>

        <section id="deal" className="mx-auto max-w-6xl px-4 py-8">
          <div className="grid gap-4 lg:grid-cols-2">
            <article className="rounded-[28px] border border-line bg-white p-7">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-muted">You pay</p>
              <p className="mt-3 font-display text-5xl font-semibold">{money(PRICE_CENTS)}</p>
              <p className="mt-3 text-muted">One payment for 30 days. A plan, daily check-ins, and four weekly reviews for the thing you name.</p>
            </article>
            <article className="rounded-[28px] bg-gold p-7 text-[#3A2500]">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em]">If you finish</p>
              <p className="mt-3 font-display text-5xl font-semibold">+{money(REFUND_CENTS)}</p>
              <p className="mt-3">Request it. We review the month and send {money(REFUND_CENTS)} back. If you don&apos;t finish, we keep the {money(PRICE_CENTS)}.</p>
            </article>
          </div>
        </section>

        <section id="how" className="mx-auto max-w-6xl px-4 py-12">
          <h2 className="font-display text-4xl font-semibold tracking-tight">One month. One thing.</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {steps.map((step) => (
              <article key={step.n} className="rounded-[22px] border border-line bg-white p-5">
                <p className="font-mono text-[11px] text-violet-ink">{step.n}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="questions" className="mx-auto max-w-3xl px-4 py-12">
          <h2 className="font-display text-4xl font-semibold tracking-tight">Questions</h2>
          <div className="mt-6 grid gap-3">
            {faqs.map((item) => (
              <details key={item.q} className="rounded-2xl border border-line bg-white px-4 py-3">
                <summary className="cursor-pointer font-semibold">{item.q}</summary>
                <p className="mt-2 text-sm leading-6 text-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>FinishLine · a 30-day finish, not a forever subscription.</p>
          <div className="flex gap-4">
            <a href="/terms" className="rounded-md">Terms</a>
            <a href="/privacy" className="rounded-md">Privacy</a>
            <a href="/install" className="rounded-md">Install the app</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
