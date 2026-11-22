import { Brand } from "./mark";
import { signOutAction } from "@/lib/actions";

const steps = ["Course", "Time", "Plan", "Checkout"];

export function Wizard({ step, title, lede, children }: { step: string; title: string; lede: string; children: React.ReactNode }) {
  const current = Number(step.match(/\d/)?.[0] ?? "1");
  return (
    <div style={{ minHeight: "100dvh", background: "var(--page)" }}>
      <header className="wizard-head">
        <Brand />
        <ol className="wizard-steps" aria-label="Setup">
          {steps.map((label, index) => (
            <li key={label} className={index + 1 === current ? "iris" : "dim"}>
              {index + 1 < current ? "✓ " : `${index + 1} `}
              {label}
            </li>
          ))}
        </ol>
        <form action={signOutAction}>
          <button className="btn btn-text" type="submit">Sign out</button>
        </form>
      </header>
      <main id="content" style={{ width: "min(760px, calc(100% - 40px))", margin: "0 auto", paddingBottom: 64 }}>
        <p className="mono iris">{step}</p>
        <h1 className="h1 wizard-title" style={{ marginTop: 10 }}>{title}</h1>
        <p className="muted" style={{ marginTop: 10, fontSize: 16 }}>{lede}</p>
        <div style={{ marginTop: 28 }}>{children}</div>
      </main>
    </div>
  );
}
