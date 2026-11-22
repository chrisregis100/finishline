import { Brand } from "@/components/mark";

export default function TermsPage() {
  return (
    <main id="content" style={{ width: "min(720px, calc(100% - 40px))", margin: "0 auto", padding: "48px 0" }}>
      <Brand />
      <p className="pill gold" style={{ marginTop: 28 }}>Placeholder</p>
      <h1 className="h1" style={{ marginTop: 16 }}>Terms of use</h1>
      <p className="mt-4 leading-7 text-muted">
        This page is a placeholder, not a legal agreement. Before anyone is charged in production, replace it with terms reviewed by counsel. The product intent is: $79 for one 30-day month, a $40 refund only after you finish the units you set and a review approves the request, and no refund if you delete the account while a month is open.
      </p>
    </main>
  );
}
