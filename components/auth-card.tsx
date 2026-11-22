import { JourneyPath } from "./journey-path";
import { Brand } from "./mark";

export function AuthCard({ title, lede, children }: { title: string; lede: string; children: React.ReactNode }) {
  return (
    <div className="auth-split">
      <main id="content" style={{ display: "flex", flexDirection: "column", padding: "28px 40px", minHeight: "100dvh", background: "#fff" }}>
        <Brand />
        <div style={{ margin: "auto 0", width: "min(400px, 100%)" }}>
          <h1 className="h1">{title}</h1>
          <p className="muted" style={{ fontSize: 16, marginTop: 10 }}>{lede}</p>
          <div style={{ marginTop: 28 }}>{children}</div>
        </div>
        <div className="dim" style={{ fontSize: 12.5, display: "flex", gap: 20 }}>
          <span>© 2026 FinishLine</span>
          <a href="/terms">Terms</a>
          <a href="/privacy">Privacy</a>
        </div>
      </main>
      <aside className="auth-panel" aria-hidden="true">
        <JourneyPath
          d="M150 650 C 190 500 420 590 400 430 S 580 250 700 220"
          today={12}
          miss={[10]}
          width={840}
          height={900}
          reviewLabels
          labels={[1, 3]}
          labelDy={{ 7: 22, 21: 24 }}
        />
        <div className="coin" style={{ position: "absolute", left: 654, top: 46, width: 112, height: 112, transform: "rotate(8deg)" }}>
          <div>
            <b style={{ fontSize: 34 }}>+$40</b>
            <small>your refund</small>
          </div>
        </div>
        <div style={{ position: "absolute", left: 96, bottom: 64, maxWidth: 420 }}>
          <div className="display" style={{ fontSize: 28, fontWeight: 700, lineHeight: 1.15 }}>
            Finish what you<br />already started.
          </div>
          <div className="mono dim" style={{ marginTop: 12 }}>30 days · Real accountability</div>
        </div>
      </aside>
    </div>
  );
}
