import { Brand } from "@/components/mark";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(480px, 100%)" }}>
        <Brand />
        <p className="mono dim" style={{ marginTop: 28 }}>404</p>
        <h1 className="h1" style={{ marginTop: 8 }}>That page isn&apos;t on the plan.</h1>
        <Link className="btn btn-primary" href="/" style={{ marginTop: 20 }}>Back to FinishLine</Link>
      </div>
    </main>
  );
}
