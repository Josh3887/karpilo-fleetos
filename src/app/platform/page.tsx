import Link from "next/link";
export default function PlatformHome() {
  const cards = [
    [
      "Command Center",
      "/platform/command-center",
      "System-wide command visibility, search, pinned entities, and recent activity.",
    ],
    [
      "Tenants",
      "/platform/tenants",
      "Tenant directory and carrier visibility.",
    ],
    ["Onboarding", "/platform/onboarding", "Provisioning and activation flow."],
    ["Branding", "/platform/branding", "Platform visual identity control."],
    ["Modules", "/platform/modules", "Module inventory and enablement."],
    [
      "Integrations",
      "/platform/integrations",
      "External connections and services.",
    ],
    ["Health", "/platform/health", "System condition and readiness."],
    ["Trust", "/platform/trust", "Governance and trust posture."],
    ["Registry", "/platform/registry", "Entities, identifiers, schemas."],
    ["Security", "/platform/security", "Auth, audit, zero-trust."],
    ["Automation", "/platform/automation", "Rules, triggers, simulator."],
    ["Notifications", "/platform/notifications", "Alerts, channels, logs."],
    ["Subscriptions", "/platform/subscriptions", "Plans, usage, billing."],
    ["Tenant Config", "/platform/tenant-config", "Flags, overrides, mapping."],
    ["Users", "/platform/users", "User management."],
    ["Billing", "/platform/billing", "Financial control layer."],

    [
      "Telemetry",
      "/platform/telemetry",
      "Developer-owned build intelligence, baselines, sessions, and metrics, milestones.",
    ],
  ];
  return (
    <div style={{ display: "grid", gap: 18 }}>
      <div>
        <div
          style={{
            fontSize: 11,
            textTransform: "uppercase",
            letterSpacing: 1.4,
            color: "#7ef9ff",
            fontWeight: 800,
            marginBottom: 8,
          }}
        >
          Platform Command Home
        </div>
        <h2
          style={{
            margin: 0,
            fontSize: 34,
            lineHeight: 1.05,
            color: "#f5f7fb",
          }}
        >
          Platform Control Surface
        </h2>
        <p
          style={{
            marginTop: 10,
            color: "#a8b3c7",
            lineHeight: 1.7,
            maxWidth: 880,
          }}
        >
          Govern tenants, security, automation, subscriptions, registry, and
          system readiness from the platform layer.
        </p>
      </div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: 16,
        }}
      >
        {cards.map(([label, href, desc]) => (
          <Link
            key={href}
            href={href}
            style={{
              textDecoration: "none",
              color: "#f5f7fb",
              borderRadius: 18,
              padding: 18,
              background: "rgba(18,29,54,0.8)",
              border: "1px solid rgba(77,184,255,0.16)",
              boxShadow: "0 0 18px rgba(77,184,255,0.05)",
              display: "grid",
              gap: 8,
            }}
          >
            <div
              style={{
                fontSize: 11,
                textTransform: "uppercase",
                letterSpacing: 1.2,
                color: "#ff2b2b",
                fontWeight: 800,
              }}
            >
              Platform
            </div>
            <div style={{ fontSize: 20, fontWeight: 800 }}>{label}</div>
            <div style={{ fontSize: 13, color: "#a8b3c7" }}>{desc}</div>
            <div style={{ fontSize: 12, color: "#7ef9ff" }}>{href}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
