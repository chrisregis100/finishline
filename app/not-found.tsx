import { Brand } from "@/components/mark";
import Link from "next/link";

export default function NotFound() {
  return (
    <main id="content" style={{ minHeight: "100dvh", display: "grid", placeItems: "center", padding: 24 }}>
      <div style={{ width: "min(480px, 100%)" }}>
        <Brand />
        <p className="mono dim" style={{ marginTop: 28 }}>404</p>
        <h1 className="h1" style={{ marginTop: 8 }}>This path doesn&apos;t go anywhere.</h1>
        <p className="muted" style={{ marginTop: 8 }}>The page moved, or the link is wrong.</p>
        <Link className="btn btn-primary" href="/today" style={{ marginTop: 20 }}>Back to Today</Link>
      </div>
    </main>
  );
}
