"use client";

export default function AccessOverlay({ reason }: { reason: string }) {
  return (
    <div style={{
      position: "fixed",
      inset: 0,
      background: "rgba(5,8,18,0.88)",
      backdropFilter: "blur(10px)",
      display: "grid",
      placeItems: "center",
      zIndex: 9999
    }}>
      <div style={{
        width: 420,
        padding: 24,
        borderRadius: 18,
        background: "rgba(15,21,38,0.95)",
        border: "1px solid rgba(255,43,43,0.4)",
        color: "#fff",
        textAlign: "center",
        display: "grid",
        gap: 12
      }}>
        <div style={{ fontSize: 12, letterSpacing: 1.4, color: "#ff2b2b", fontWeight: 800 }}>
          ACCESS RESTRICTED
        </div>
        <div style={{ fontSize: 20, fontWeight: 800 }}>
          You do not have permission
        </div>
        <div style={{ fontSize: 13, color: "#a8b3c7" }}>
          Reason: {reason}
        </div>
      </div>
    </div>
  );
}
