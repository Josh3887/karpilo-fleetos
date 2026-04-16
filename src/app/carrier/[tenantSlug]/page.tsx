import Link from "next/link";

type PageProps = {
  params: {
    tenantSlug: string;
  };
};

type StatusTone = "green" | "yellow" | "red" | "blue" | "gray";

const identityFields = [
  { label: "Carrier Name", value: "Karpilo Demo Carrier" },
  { label: "Tenant Slug", value: "derived-from-route" },
  { label: "DOT / MC Profile", value: "Connected" },
  { label: "Support Contact", value: "support@carrier-domain.com" },
];

const brandingFields = [
  { label: "Primary Brand", value: "Karpilo FleetOS Carrier Layer" },
  { label: "Logo Package", value: "Uploaded" },
  { label: "Theme Preset", value: "Midnight Asphalt" },
  { label: "Portal Naming", value: "Configured" },
];

const accessRows = [
  {
    name: "Platform Super Admin",
    scope: "Platform",
    description: "Global platform control over tenant provisioning and locked system policies.",
    status: "Protected",
  },
  {
    name: "Carrier Owner",
    scope: "Tenant",
    description: "Highest carrier-level authority for identity, billing visibility, modules, and admin policy.",
    status: "Active",
  },
  {
    name: "Carrier Admin",
    scope: "Tenant",
    description: "Manages tenant settings, users, branding, and available system modules.",
    status: "Active",
  },
  {
    name: "Compliance Manager",
    scope: "Tenant",
    description: "Access to compliance-related configuration and document governance only.",
    status: "Scoped",
  },
  {
    name: "Read-Only Auditor",
    scope: "Tenant",
    description: "View-only access for audit and review without configuration rights.",
    status: "Scoped",
  },
];

const moduleRows = [
  {
    name: "Operations Portal",
    description: "Controls whether the operations layer is available to this tenant.",
    status: "Enabled",
    tone: "green" as StatusTone,
  },
  {
    name: "Driver Portal",
    description: "Controls whether the carrier can expose driver-facing experiences.",
    status: "Enabled",
    tone: "green" as StatusTone,
  },
  {
    name: "Compliance Center",
    description: "Carrier compliance module access and tenant-wide defaults.",
    status: "Enabled",
    tone: "green" as StatusTone,
  },
  {
    name: "Maintenance Hub",
    description: "Module availability only. No execution surfaces shown here.",
    status: "Disabled",
    tone: "gray" as StatusTone,
  },
  {
    name: "Brokerage Layer",
    description: "Reserved expansion surface for carrier-level enablement controls.",
    status: "Planned",
    tone: "blue" as StatusTone,
  },
  {
    name: "API / Integrations",
    description: "Controls access to external data links and feature-level integration flags.",
    status: "Review",
    tone: "yellow" as StatusTone,
  },
];

const setupRows = [
  {
    label: "Tenant Provisioning",
    value: "Complete",
    tone: "green" as StatusTone,
  },
  {
    label: "Domain Mapping",
    value: "Pending",
    tone: "yellow" as StatusTone,
  },
  {
    label: "SSO / Identity Federation",
    value: "Not Configured",
    tone: "gray" as StatusTone,
  },
  {
    label: "Email Sender Verification",
    value: "Pending",
    tone: "yellow" as StatusTone,
  },
  {
    label: "Storage Buckets",
    value: "Ready",
    tone: "green" as StatusTone,
  },
  {
    label: "Audit Logging",
    value: "Enabled",
    tone: "green" as StatusTone,
  },
];

const governanceRows = [
  {
    title: "Environment Guardrails",
    text: "Lock production-sensitive settings behind elevated permission gates and require explicit admin review for material tenant changes.",
  },
  {
    title: "Brand Governance",
    text: "Keep logo, color theme, naming conventions, and external-facing identity consistent across all tenant-visible surfaces.",
  },
  {
    title: "Access Governance",
    text: "Define who can provision users, assign roles, change module availability, and edit protected configuration.",
  },
  {
    title: "Module Governance",
    text: "Enable or disable tenant modules without exposing operational execution from the control layer itself.",
  },
  {
    title: "System Readiness",
    text: "Track configuration completeness for launch, expansion, and internal rollout stages.",
  },
  {
    title: "Audit Integrity",
    text: "Preserve a traceable record of structural changes to tenant settings, permissions, and module states.",
  },
];

const readinessChecklist = [
  "Carrier identity verified",
  "Brand assets uploaded",
  "Access model assigned",
  "Admin roles confirmed",
  "Module policy reviewed",
  "Environment defaults approved",
  "Audit logging enabled",
  "Tenant marked launch-ready",
];

function statusClasses(tone: StatusTone) {
  switch (tone) {
    case "green":
      return {
        pill: {
          background: "rgba(16,185,129,0.14)",
          color: "#a7f3d0",
          border: "1px solid rgba(16,185,129,0.32)",
        },
      };
    case "yellow":
      return {
        pill: {
          background: "rgba(245,158,11,0.14)",
          color: "#fde68a",
          border: "1px solid rgba(245,158,11,0.32)",
        },
      };
    case "red":
      return {
        pill: {
          background: "rgba(239,68,68,0.14)",
          color: "#fecaca",
          border: "1px solid rgba(239,68,68,0.32)",
        },
      };
    case "blue":
      return {
        pill: {
          background: "rgba(59,130,246,0.14)",
          color: "#bfdbfe",
          border: "1px solid rgba(59,130,246,0.32)",
        },
      };
    default:
      return {
        pill: {
          background: "rgba(148,163,184,0.12)",
          color: "#cbd5e1",
          border: "1px solid rgba(148,163,184,0.24)",
        },
      };
  }
}

function PageShell({
  children,
  tenantSlug,
}: {
  children: React.ReactNode;
  tenantSlug: string;
}) {
  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "linear-gradient(180deg, #071019 0%, #0b1520 40%, #0f172a 100%)",
        color: "#e5e7eb",
      }}
    >
      <div
        style={{
          maxWidth: 1480,
          margin: "0 auto",
          padding: "32px 20px 64px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                gap: 8,
                fontSize: 13,
                color: "#94a3b8",
                marginBottom: 10,
              }}
            >
              <Link href="/carrier" style={{ color: "#93c5fd", textDecoration: "none" }}>
                Carrier Home
              </Link>
              <span>/</span>
              <span>{tenantSlug}</span>
              <span>/</span>
              <span style={{ color: "#e5e7eb" }}>Control Center</span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: "clamp(28px, 4vw, 42px)",
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
              }}
            >
              Carrier Control Center
            </h1>

            <p
              style={{
                marginTop: 10,
                marginBottom: 0,
                maxWidth: 880,
                color: "#94a3b8",
                fontSize: 15,
                lineHeight: 1.6,
              }}
            >
              Tenant-level configuration surface for carrier identity, branding, access control,
              module governance, and system readiness. This layer defines how the carrier is
              structured before anyone touches operational workflows.
            </p>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 10,
            }}
          >
            <ActionButton href={`/carrier/${tenantSlug}/admin`} label="Open Operations" tone="secondary" />
            <ActionButton href={`/carrier/${tenantSlug}`} label="Refresh Control Layer" tone="primary" />
          </div>
        </div>

        {children}
      </div>
    </main>
  );
}

function ActionButton({
  href,
  label,
  tone,
}: {
  href: string;
  label: string;
  tone: "primary" | "secondary";
}) {
  const styles =
    tone === "primary"
      ? {
          background: "linear-gradient(135deg, #2563eb 0%, #1d4ed8 100%)",
          color: "#ffffff",
          border: "1px solid rgba(255,255,255,0.08)",
        }
      : {
          background: "rgba(15,23,42,0.7)",
          color: "#dbeafe",
          border: "1px solid rgba(148,163,184,0.22)",
        };

  return (
    <Link
      href={href}
      style={{
        ...styles,
        textDecoration: "none",
        padding: "12px 16px",
        borderRadius: 12,
        fontSize: 14,
        fontWeight: 700,
        display: "inline-flex",
        alignItems: "center",
        gap: 8,
      }}
    >
      {label}
    </Link>
  );
}

function SectionCard({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        background: "rgba(15, 23, 42, 0.76)",
        border: "1px solid rgba(148, 163, 184, 0.16)",
        borderRadius: 20,
        padding: 20,
        backdropFilter: "blur(10px)",
        boxShadow: "0 18px 60px rgba(0,0,0,0.18)",
      }}
    >
      <div style={{ marginBottom: 16 }}>
        <h2
          style={{
            margin: 0,
            fontSize: 20,
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </h2>
        {subtitle ? (
          <p
            style={{
              margin: "8px 0 0",
              color: "#94a3b8",
              fontSize: 14,
              lineHeight: 1.6,
            }}
          >
            {subtitle}
          </p>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function StatTile({
  label,
  value,
  subvalue,
}: {
  label: string;
  value: string;
  subvalue?: string;
}) {
  return (
    <div
      style={{
        background: "rgba(2, 6, 23, 0.45)",
        border: "1px solid rgba(148, 163, 184, 0.14)",
        borderRadius: 16,
        padding: 16,
      }}
    >
      <div style={{ fontSize: 12, textTransform: "uppercase", letterSpacing: "0.08em", color: "#94a3b8" }}>
        {label}
      </div>
      <div style={{ marginTop: 8, fontSize: 24, fontWeight: 800, lineHeight: 1.1 }}>{value}</div>
      {subvalue ? (
        <div style={{ marginTop: 8, color: "#94a3b8", fontSize: 13 }}>{subvalue}</div>
      ) : null}
    </div>
  );
}

function StatusPill({
  label,
  tone,
}: {
  label: string;
  tone: StatusTone;
}) {
  const styles = statusClasses(tone).pill;

  return (
    <span
      style={{
        ...styles,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 999,
        padding: "6px 10px",
        fontSize: 12,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {label}
    </span>
  );
}

function InfoGrid({
  items,
  dynamicTenantSlug,
}: {
  items: { label: string; value: string }[];
  dynamicTenantSlug?: string;
}) {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: 14,
      }}
    >
      {items.map((item) => (
        <div
          key={item.label}
          style={{
            background: "rgba(2, 6, 23, 0.4)",
            border: "1px solid rgba(148,163,184,0.12)",
            borderRadius: 16,
            padding: 16,
          }}
        >
          <div style={{ fontSize: 12, color: "#94a3b8", marginBottom: 8 }}>{item.label}</div>
          <div style={{ fontSize: 15, fontWeight: 700, color: "#f8fafc" }}>
            {item.value === "derived-from-route" ? dynamicTenantSlug : item.value}
          </div>
        </div>
      ))}
    </div>
  );
}

export default function CarrierTenantControlPage({ params }: PageProps) {
  const tenantSlug = decodeURIComponent(params.tenantSlug);

  return (
    <PageShell tenantSlug={tenantSlug}>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(12, minmax(0, 1fr))",
          gap: 18,
        }}
      >
        <div style={{ gridColumn: "span 12" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
              gap: 14,
            }}
          >
            <StatTile label="Control Status" value="Structured" subvalue="Tenant control layer is separated from operations." />
            <StatTile label="Tenant" value={tenantSlug} subvalue="Route-bound carrier control surface." />
            <StatTile label="Modules Governed" value="06" subvalue="Availability managed here, execution elsewhere." />
            <StatTile label="Launch Readiness" value="76%" subvalue="Configuration and identity rollout progress." />
          </div>
        </div>

        <div style={{ gridColumn: "span 12 / span 12" }}>
          <SectionCard
            title="Control Layer Map"
            subtitle="This page governs structure and permissioning for the carrier tenant. Operations remain downstream in a separate route."
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 14,
              }}
            >
              <MapCard
                title="/carrier/"
                text="Carrier home entry for tenant discovery, entry navigation, and top-level carrier routing."
              />
              <MapCard
                title={`/carrier/${tenantSlug}`}
                text="Control Center for branding, system policy, modules, access, and launch readiness."
                active
              />
              <MapCard
                title={`/carrier/${tenantSlug}/admin`}
                text="Operations layer for execution workspaces, team workflows, and carrier activity."
              />
            </div>
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 6 / span 6" }}>
          <SectionCard
            title="Carrier Identity"
            subtitle="Core tenant identity and organization-level metadata."
          >
            <InfoGrid items={identityFields} dynamicTenantSlug={tenantSlug} />
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 6 / span 6" }}>
          <SectionCard
            title="Brand Configuration"
            subtitle="Tenant-level visual identity and branded portal controls."
          >
            <InfoGrid items={brandingFields} />
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 12 / span 12" }}>
          <SectionCard
            title="Access Control"
            subtitle="Role model for tenant governance. This section is about authority boundaries, not operational workload."
          >
            <div style={{ display: "grid", gap: 12 }}>
              {accessRows.map((row) => (
                <div
                  key={row.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(220px, 280px) minmax(120px, 160px) 1fr minmax(90px, 130px)",
                    gap: 12,
                    alignItems: "center",
                    background: "rgba(2,6,23,0.4)",
                    border: "1px solid rgba(148,163,184,0.12)",
                    borderRadius: 16,
                    padding: 14,
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 800 }}>{row.name}</div>
                  </div>
                  <div style={{ color: "#93c5fd", fontWeight: 700 }}>{row.scope}</div>
                  <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.55 }}>{row.description}</div>
                  <div style={{ justifySelf: "end" }}>
                    <StatusPill
                      label={row.status}
                      tone={row.status === "Active" ? "green" : row.status === "Protected" ? "red" : "blue"}
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 7 / span 7" }}>
          <SectionCard
            title="Module Governance"
            subtitle="Enablement layer for tenant modules. Availability is managed here; execution belongs somewhere else."
          >
            <div style={{ display: "grid", gap: 12 }}>
              {moduleRows.map((row) => (
                <div
                  key={row.name}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "minmax(220px, 260px) 1fr minmax(100px, 120px)",
                    gap: 12,
                    alignItems: "center",
                    background: "rgba(2, 6, 23, 0.42)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                    borderRadius: 16,
                    padding: 14,
                  }}
                >
                  <div style={{ fontWeight: 800 }}>{row.name}</div>
                  <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.55 }}>{row.description}</div>
                  <div style={{ justifySelf: "end" }}>
                    <StatusPill label={row.status} tone={row.tone} />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 5 / span 5" }}>
          <SectionCard
            title="System Setup"
            subtitle="Tenant environment, infrastructure readiness, and foundational setup status."
          >
            <div style={{ display: "grid", gap: 12 }}>
              {setupRows.map((row) => (
                <div
                  key={row.label}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: 12,
                    background: "rgba(2, 6, 23, 0.42)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                    borderRadius: 16,
                    padding: 14,
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{row.label}</div>
                  <StatusPill label={row.value} tone={row.tone} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 7 / span 7" }}>
          <SectionCard
            title="Governance Standards"
            subtitle="What this layer protects and why it exists."
          >
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: 14,
              }}
            >
              {governanceRows.map((item) => (
                <div
                  key={item.title}
                  style={{
                    background: "rgba(2, 6, 23, 0.42)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                    borderRadius: 16,
                    padding: 16,
                  }}
                >
                  <h3
                    style={{
                      margin: 0,
                      fontSize: 16,
                      lineHeight: 1.2,
                    }}
                  >
                    {item.title}
                  </h3>
                  <p
                    style={{
                      margin: "10px 0 0",
                      color: "#94a3b8",
                      fontSize: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div style={{ gridColumn: "span 5 / span 5" }}>
          <SectionCard
            title="Launch Readiness"
            subtitle="Structural checklist before the tenant is considered fully configured."
          >
            <div style={{ display: "grid", gap: 12 }}>
              {readinessChecklist.map((item, index) => (
                <div
                  key={item}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    background: "rgba(2, 6, 23, 0.42)",
                    border: "1px solid rgba(148, 163, 184, 0.12)",
                    borderRadius: 16,
                    padding: 14,
                  }}
                >
                  <div
                    style={{
                      width: 28,
                      height: 28,
                      borderRadius: 999,
                      background: index < 6 ? "rgba(16,185,129,0.16)" : "rgba(148,163,184,0.12)",
                      border: index < 6 ? "1px solid rgba(16,185,129,0.32)" : "1px solid rgba(148,163,184,0.22)",
                      display: "grid",
                      placeItems: "center",
                      fontWeight: 800,
                      color: index < 6 ? "#a7f3d0" : "#cbd5e1",
                      fontSize: 13,
                      flexShrink: 0,
                    }}
                  >
                    {index + 1}
                  </div>
                  <div style={{ fontSize: 14, lineHeight: 1.5 }}>{item}</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </PageShell>
  );
}

function MapCard({
  title,
  text,
  active = false,
}: {
  title: string;
  text: string;
  active?: boolean;
}) {
  return (
    <div
      style={{
        background: active ? "rgba(30, 64, 175, 0.18)" : "rgba(2, 6, 23, 0.42)",
        border: active
          ? "1px solid rgba(96, 165, 250, 0.36)"
          : "1px solid rgba(148, 163, 184, 0.12)",
        borderRadius: 16,
        padding: 16,
      }}
    >
      <div
        style={{
          fontFamily:
            'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace',
          color: active ? "#bfdbfe" : "#e2e8f0",
          fontSize: 14,
          fontWeight: 700,
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      <p
        style={{
          margin: 0,
          color: "#94a3b8",
          fontSize: 14,
          lineHeight: 1.6,
        }}
      >
        {text}
      </p>
    </div>
  );
}