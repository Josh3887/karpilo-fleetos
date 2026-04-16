"use client";

import { useState } from "react";
import { useParams } from "next/navigation";

export default function LeasedFleetAccessKeysPage() {
  const params = useParams();
  const tenantSlug = String(params.tenantSlug || "demo");

  const [leasedFleetSlug, setLeasedFleetSlug] = useState("fleet-a");
  const [issuedByTenantUserId, setIssuedByTenantUserId] = useState("tenant-admin-1");
  const [permissionsProfile, setPermissionsProfile] = useState("default");
  const [customFeatures, setCustomFeatures] = useState("basic_dispatch,fuel_tracking,settlement_visibility");
  const [createResult, setCreateResult] = useState("");

  const [keyToValidate, setKeyToValidate] = useState("");
  const [validateResult, setValidateResult] = useState("");

  const createKey = async () => {
    const res = await fetch(`/api/carrier/${tenantSlug}/leased-fleet/access-keys/create`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        leasedFleetSlug,
        issuedByTenantUserId,
        permissionsProfile,
        customFeatures: customFeatures.split(",").map((v) => v.trim()).filter(Boolean),
      }),
    });
    const data = await res.json();
    setCreateResult(JSON.stringify(data, null, 2));
    if (data.key) setKeyToValidate(data.key);
  };

  const validateKey = async () => {
    const res = await fetch(`/api/carrier/${tenantSlug}/leased-fleet/access-keys/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key: keyToValidate }),
    });
    const data = await res.json();
    setValidateResult(JSON.stringify(data, null, 2));
  };

  return (
    <div style={{ display: "grid", gap: 24 }}>
      <section style={{ display: "grid", gap: 12 }}>
        <h1 style={{ margin: 0 }}>Leased Fleet Access Keys</h1>
        <p style={{ margin: 0, color: "#a8b3c7" }}>Issue and validate tenant-scoped secondary keys for leased fleets operating under your umbrella.</p>
      </section>

      <section style={{ display: "grid", gap: 12, padding: 16, borderRadius: 16, background: "rgba(18,29,54,0.8)", border: "1px solid rgba(77,184,255,0.14)" }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Create Secondary Key</h2>
        <input value={leasedFleetSlug} onChange={(e) => setLeasedFleetSlug(e.target.value)} placeholder="leased fleet slug" style={inputStyle} />
        <input value={issuedByTenantUserId} onChange={(e) => setIssuedByTenantUserId(e.target.value)} placeholder="issued by tenant user id" style={inputStyle} />
        <input value={permissionsProfile} onChange={(e) => setPermissionsProfile(e.target.value)} placeholder="permissions profile" style={inputStyle} />
        <input value={customFeatures} onChange={(e) => setCustomFeatures(e.target.value)} placeholder="comma-separated custom features" style={inputStyle} />
        <button onClick={createKey} style={buttonStyle}>Create Key</button>
        <pre style={preStyle}>{createResult || "No key created yet."}</pre>
      </section>

      <section style={{ display: "grid", gap: 12, padding: 16, borderRadius: 16, background: "rgba(18,29,54,0.8)", border: "1px solid rgba(77,184,255,0.14)" }}>
        <h2 style={{ margin: 0, fontSize: 20 }}>Validate Secondary Key</h2>
        <input value={keyToValidate} onChange={(e) => setKeyToValidate(e.target.value)} placeholder="enter leased fleet key" style={inputStyle} />
        <button onClick={validateKey} style={buttonStyle}>Validate Key</button>
        <pre style={preStyle}>{validateResult || "No validation run yet."}</pre>
      </section>
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid rgba(77,184,255,0.18)",
  background: "rgba(5,8,18,0.92)",
  color: "#fff",
};

const buttonStyle: React.CSSProperties = {
  padding: "12px 14px",
  borderRadius: 12,
  border: "1px solid rgba(255,43,43,0.35)",
  background: "linear-gradient(135deg, rgba(190,20,20,0.95) 0%, rgba(110,0,0,0.95) 100%)",
  color: "#fff",
  fontWeight: 800,
  cursor: "pointer",
};

const preStyle: React.CSSProperties = {
  margin: 0,
  padding: 12,
  borderRadius: 12,
  background: "rgba(5,8,18,0.92)",
  color: "#d7e3ff",
  overflowX: "auto",
  whiteSpace: "pre-wrap",
};
