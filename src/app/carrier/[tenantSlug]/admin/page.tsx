import Link from "next/link";

export default function CarrierAdminHome({ params }: { params: { tenantSlug: string } }) {
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div>
        <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.4, color: "#7ef9ff", fontWeight: 800, marginBottom: 8 }}>Operations Home</div>
        <h2 style={{ margin: 0, fontSize: 34, lineHeight: 1.05, color: "#f5f7fb" }}>Carrier Operations Command</h2>
        <p style={{ marginTop: 10, color: "#a8b3c7", lineHeight: 1.7, maxWidth: 820 }}>This is the active working surface for credentialed personnel. Dispatch, drivers, compliance, documents, financials, incidents, and service operations should run from this environment under role barriers and credential control.</p>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 16 }}>
        {[["Dashboard", `/carrier/${params.tenantSlug}/admin/dashboard`],["Operations", `/carrier/${params.tenantSlug}/admin/operations`],["Drivers", `/carrier/${params.tenantSlug}/admin/drivers`],["Compliance", `/carrier/${params.tenantSlug}/admin/compliance`],["Equipment", `/carrier/${params.tenantSlug}/admin/equipment`],["Financials", `/carrier/${params.tenantSlug}/admin/financials`],["Documents", `/carrier/${params.tenantSlug}/admin/documents`],["Incidents", `/carrier/${params.tenantSlug}/admin/incidents`]].map(([label, href]) => (
          <Link key={href} href={href as string} style={{ textDecoration: "none", color: "#f5f7fb", borderRadius: 18, padding: 18, background: "rgba(18,29,54,0.8)", border: "1px solid rgba(77,184,255,0.16)", boxShadow: "0 0 18px rgba(77,184,255,0.05)" }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.2, color: "#ff2b2b", fontWeight: 800, marginBottom: 8 }}>Operations</div>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 6 }}>{label}</div>
            <div style={{ fontSize: 13, color: "#a8b3c7" }}>{href}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
