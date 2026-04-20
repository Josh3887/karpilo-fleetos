"use client";

import { useState } from "react";

export default function ArchiveNowButton() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function handleArchive() {
    try {
      setLoading(true);
      setError(null);
      setMessage(null);

      const res = await fetch("/api/automation/archive", {
        method: "POST",
      });

      const json = await res.json();

      if (!res.ok || !json.ok) {
        throw new Error(json.error || "Archive failed");
      }

      setMessage(
        json.archived > 0
          ? `Archived ${json.archived} record${json.archived === 1 ? "" : "s"}.`
          : json.message || "No new data to archive.",
      );

      window.location.reload();
    } catch (err: any) {
      setError(err.message || "Archive failed");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 8 }}>
      <button
        type="button"
        onClick={handleArchive}
        disabled={loading}
        style={{
          padding: "10px 14px",
          borderRadius: 10,
          border: "1px solid rgba(77,184,255,0.24)",
          background: "rgba(18,29,54,0.8)",
          color: "#f5f7fb",
          cursor: loading ? "not-allowed" : "pointer",
        }}
      >
        {loading ? "Archiving..." : "Archive Now"}
      </button>

      {message ? (
        <div style={{ fontSize: 12, color: "#7ef9ff" }}>{message}</div>
      ) : null}

      {error ? (
        <div style={{ fontSize: 12, color: "#ff6b6b" }}>{error}</div>
      ) : null}
    </div>
  );
}
