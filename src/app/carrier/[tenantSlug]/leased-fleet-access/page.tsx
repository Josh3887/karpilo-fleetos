"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";

export default function LeasedFleetAccessPage() {
  const [key, setKey] = useState("");
  const [status, setStatus] = useState("");
  const router = useRouter();
  const params = useParams();
  const tenantSlug = String(params.tenantSlug || "");

  const submit = async () => {
    const res = await fetch(`/api/carrier/${tenantSlug}/leased-fleet/access-keys/validate`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ key }),
    });

    const data = await res.json();

    if (data.valid) {
      localStorage.setItem("tier", data.tier);
      localStorage.setItem("tenantSlug", data.parentTenantSlug);
      localStorage.setItem("leasedFleetSlug", data.leasedFleetSlug);
      localStorage.setItem("customFeatures", JSON.stringify(data.customFeatures || []));
      localStorage.setItem("permissionsProfile", data.permissionsProfile || "default");
      router.push(`/carrier/${data.parentTenantSlug}/leased-fleet/${data.leasedFleetSlug}`);
      return;
    }

    setStatus(data.expired ? "Secondary key expired" : "Invalid secondary key");
  };

  return (
    <div style={{ padding: 40 }}>
      <h1>Leased Fleet Access</h1>
      <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="Enter secondary access key" />
      <button onClick={submit}>Submit</button>
      <p>{status}</p>
    </div>
  );
}
