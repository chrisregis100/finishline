export default function AppLoading() {
  return (
    <main id="content" className="main" aria-busy="true" aria-live="polite">
      <div className="sk" style={{ width: 120, height: 12 }} />
      <div className="sk" style={{ width: "46%", height: 36, marginTop: 14 }} />
      <div className="sk" style={{ height: 180, marginTop: 18 }} />
      <div className="sk" style={{ height: 280, marginTop: 16 }} />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 12, marginTop: 16 }}>
        <div className="sk" style={{ height: 140 }} />
        <div className="sk" style={{ height: 140 }} />
        <div className="sk" style={{ height: 140 }} />
      </div>
    </main>
  );
}
