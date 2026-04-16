"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AccessPage() {
  const [key, setKey] = useState("");
  const router = useRouter();

  const submit = async () => {
    const res = await fetch("/api/access/validate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });

    const data = await res.json();

    if (!data.valid) return;

    localStorage.setItem("tier", data.tier);
    localStorage.setItem("tenantSlug", data.tenantSlug);
    localStorage.setItem("scope", data.scope);
    localStorage.setItem("destination", data.destination);
    localStorage.setItem("customFeatures", JSON.stringify(data.customFeatures || []));
    localStorage.setItem("allowedModules", JSON.stringify(data.allowedModules || []));
    localStorage.setItem("carrierPermissions", JSON.stringify(data.carrierPermissions || []));
    localStorage.setItem("leasedFleetPermissions", JSON.stringify(data.leasedFleetPermissions || []));
    localStorage.setItem("activePermissions", JSON.stringify(data.activePermissions || []));
    localStorage.setItem("allowedModules", JSON.stringify(data.allowedModules || []));
    localStorage.setItem("carrierPermissions", JSON.stringify(data.carrierPermissions || []));
    localStorage.setItem("leasedFleetPermissions", JSON.stringify(data.leasedFleetPermissions || []));

    if (data.destination) {
      router.push(data.destination);
      return;
    }

    router.push("/carrier/" + data.tenantSlug + "/admin");
  };

  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div style={{ maxWidth: 520 }}>
        <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: 1.4, color: "#7ef9ff", fontWeight: 800, marginBottom: 10 }}>Access Key Entry</div>
        <h1 style={{ margin: "0 0 12px", fontSize: 36 }}>Enter FleetOS Access Key</h1>
        <p style={{ margin: "0 0 18px", color: "#d7deec", lineHeight: 1.7 }}>Access determines system scope, environment, and permissions.</p>
        <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Enter access key" style={{ width: "100%", padding: "14px 16px", borderRadius: 14, border: "1px solid rgba(77,184,255,0.22)", background: "rgba(8,12,24,0.92)", color: "#fff", marginBottom: 14 }} />
        <button onClick={submit} style={{ padding: "12px 18px", borderRadius: 12, border: "1px solid rgba(255,90,61,0.55)", background: "linear-gradient(135deg, rgba(200,36,24,0.98) 0%, rgba(120,0,0,0.96) 100%)", color: "#fff", fontWeight: 800, cursor: "pointer" }}>Submit Access Key</button>
      </div>
    </div>
  );
}
