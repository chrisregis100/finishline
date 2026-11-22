import { Brand } from "@/components/mark";

export default function PrivacyPage() {
  return (
    <main id="content" style={{ width: "min(720px, calc(100% - 40px))", margin: "0 auto", padding: "48px 0" }}>
      <Brand />
      <p className="pill gold" style={{ marginTop: 28 }}>Placeholder</p>
      <h1 className="h1" style={{ marginTop: 16 }}>Privacy</h1>
      <p className="mt-4 leading-7 text-muted">
        This page is a placeholder, not a privacy policy. The app stores your account, the goal you name, check-ins, and payment references. It does not sell that data. Replace this page with a real policy before a public launch.
      </p>
    </main>
  );
}
