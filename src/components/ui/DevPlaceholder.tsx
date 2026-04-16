export default function DevPlaceholder({ title, path }: { title: string; path: string }) {
  return (
    <div style={{ padding: 24, borderRadius: 16, background: "rgba(20,30,60,0.6)", border: "1px solid rgba(77,184,255,0.2)" }}>
      <h2 style={{ marginBottom: 10 }}>{title}</h2>
      <p style={{ color: "#a8b3c7" }}>{path}</p>
      <div style={{ marginTop: 20, fontSize: 12, color: "#7ef9ff" }}>STATUS: ACTIVE ROUTE</div>
    </div>
  );
}
