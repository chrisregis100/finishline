import { adminRefundAction } from "@/lib/actions";
import { money } from "@/lib/config";
import { adminRefundQueue } from "@/lib/data";
import { requireAdmin } from "@/lib/session";

export const dynamic = "force-dynamic";

export default async function AdminRefundsPage({ searchParams }: { searchParams: Promise<{ saved?: string; error?: string }> }) {
  await requireAdmin();
  const rows = await adminRefundQueue();
  const query = await searchParams;
  return (
    <main id="content" className="mx-auto grid min-h-dvh max-w-3xl gap-4 px-4 py-8">
      <h1 className="font-display text-4xl font-semibold">Refund requests</h1>
      <p className="text-sm text-muted">Approving sends a $40 partial refund through Stripe when the month was paid there. Test payments are marked refunded without calling Stripe.</p>
      {query.saved ? <p className="text-sm font-semibold text-ok" role="status">Saved.</p> : null}
      {query.error ? <p className="text-sm font-medium text-danger" role="status">{query.error}</p> : null}
      {rows.length === 0 ? <p>No requests yet.</p> : null}
      {rows.map((row) => (
        <article key={row.request.id} className="rounded-[22px] border border-line bg-white p-5">
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted">{row.request.status}</p>
          <h2 className="mt-1 font-display text-2xl font-semibold">{row.goal.title}</h2>
          <p className="text-sm text-muted">{row.name} · {row.email}</p>
          <p className="mt-2 text-sm">{row.goal.unitsDone} of {row.goal.totalUnits} {row.goal.unitLabel} · {row.checkIns} check-ins · {row.goal.devPayment ? "Test payment" : "Stripe"} · {money(row.request.amountCents)}</p>
          {row.request.userNote ? <p className="mt-2 text-sm">“{row.request.userNote}”</p> : null}
          {row.request.status === "pending" ? (
            <form action={adminRefundAction} className="mt-3 grid gap-2">
              <input type="hidden" name="requestId" value={row.request.id} />
              <label className="grid gap-1 text-sm font-semibold" htmlFor={`note-${row.request.id}`}>
                Note
                <input id={`note-${row.request.id}`} name="note" className="h-12 rounded-xl border border-line px-3" />
              </label>
              <div className="flex gap-2">
                <button name="decision" value="approve" className="h-12 rounded-[14px] bg-gold px-4 font-semibold text-[#3A2500]" type="submit">Approve $40</button>
                <button name="decision" value="reject" className="h-12 rounded-[14px] border border-line px-4 font-semibold" type="submit">Reject</button>
              </div>
            </form>
          ) : (
            <p className="mt-2 text-sm text-muted">{row.request.adminNote}</p>
          )}
        </article>
      ))}
      <a className="font-semibold text-violet-ink" href="/today">Back to the app</a>
    </main>
  );
}
