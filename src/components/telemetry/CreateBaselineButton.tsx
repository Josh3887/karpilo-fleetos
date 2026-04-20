"use client";

import { useState } from "react";

export default function CreateBaselineButton() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  return (
    <div style={{ marginBottom: 16 }}>
      <button
        onClick={async () => {
          try {
            setLoading(true);
            setError(null);

            const res = await fetch("/api/telemetry/baselines", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                name: "UI Baseline",
                description: "Created from platform UI",

                notes: "Triggered from UI",
                
              }),
            });

            const json = await res.json();

            if (!res.ok || !json.ok) {
              throw new Error(json.error || "Failed to create baseline");
            }

            alert(`Created baseline: ${json.data?.[0]?.id ?? "ok"}`);
            window.location.reload();
          } catch (err: any) {
            setError(err.message || "Unknown error");
          } finally {
            setLoading(false);
          }
        }}
        disabled={loading}
        style={{
          padding: "10px 14px",
          borderRadius: 8,
          border: "1px solid rgba(77,184,255,0.3)",
          background: "rgba(18,29,54,0.9)",
          color: "#fff",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Creating..." : "+ Create Baseline"}
      </button>

      {error ? (
        <div style={{ color: "#ff6b6b", marginTop: 8, fontSize: 13 }}>
          {error}
        </div>
      ) : null}
    </div>
  );
}
