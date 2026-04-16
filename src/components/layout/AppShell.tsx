"use client";

import { usePathname, useSearchParams } from "next/navigation";
import Link from "next/link";
import { getNavigationByMode } from "@/config/navigation/resolver";
import { carrierEstablishment } from "@/config/carrier/establishment";
import { hasFeature } from "@/lib/config/features/hasFeature";
import { SYSTEM_NAME, SYSTEM_TAGLINE, SYSTEM_VERSION } from "@/config/system";
import StatusModule from "@/components/status/StatusModule";

type AppShellProps = {
  title?: string;
  eyebrow?: string;
  children: React.ReactNode;
  tenantSlug?: string;
  mode?: "tenant" | "platform" | "authority" | "external" | "mobile" | "demo" | "simulation" | "access" | "carrier";
};

export default function AppShell({ title = SYSTEM_NAME, eyebrow = SYSTEM_TAGLINE, children, tenantSlug, mode = "tenant" }: AppShellProps) {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const shellTitle = mode === "platform" ? "Platform Command" : mode === "authority" ? "Authority Command" : mode === "external" ? "External Access" : mode === "mobile" ? "Mobile Command" : mode === "demo" ? "Demo Environment" : mode === "simulation" ? "Simulation Engine" : mode === "access" ? "Secure Access" : mode === "carrier" ? "Carrier Onboarding" : "Tenant Fleet Command";
  const carrierNavigation = getNavigationByMode(mode, tenantSlug);
  const heroEyebrow = mode === "platform" ? "Platform Command" : mode === "authority" ? "Authority Access Layer" : mode === "external" ? "External Access Gateway" : mode === "mobile" ? "Mobile Command Interface" : mode === "access" ? "Secure Entry Portal" : mode === "carrier" ? "Carrier Onboarding" : "Tenant Command Center";
  const heroHeadline = mode === "platform" ? "Control the system behind every fleet." : mode === "authority" ? "Regulated access to carrier intelligence." : mode === "external" ? "Connected access to carrier operations." : mode === "mobile" ? "Driver-first operational interface." : mode === "access" ? "Enter the system through verified access." : mode === "carrier" ? "Build and configure your carrier foundation." : "Digital fleet operations, armored by design.";
  const heroText = mode === "platform" ? "Provision tenants, enforce policy, and operate the platform at scale." : mode === "authority" ? "Review, audit, and validate carrier activity through secure channels." : mode === "external" ? "Collaborate with carriers through structured external access." : mode === "mobile" ? "Operate in the field with real-time data, compliance, and execution tools." : mode === "access" ? "Validate credentials and securely enter your assigned environment." : mode === "carrier" ? "Configure identity, compliance, and operational readiness before execution begins." : "Explore the scaffolded platform, pressure-test route structure, and grow each system inside a live command shell.";
  const tier = typeof window !== "undefined" ? localStorage.getItem("tier") || "tier-1" : "tier-1";
  const customFeatures = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("customFeatures") || "[]") : [];
  const activeCarrierModule = searchParams.get("module") || "regulatory";
  const activeCarrierCommand = searchParams.get("command") || "entity";
  const activeCarrierSection = carrierEstablishment.find((section) => section.key === activeCarrierModule) ?? carrierEstablishment[0];

  return (
    <div style={styles.appBg}>
      <div style={styles.bgGrid} />
      <div style={styles.bgGlowBlue} />
      <div style={styles.bgGlowRed} />
      <header style={styles.header}>
        <div>
          <div style={styles.brandTopRow}><span style={styles.versionBadge}>{SYSTEM_VERSION}</span></div>
          <h1 style={styles.brandTitle}>{title}</h1>
          <p style={styles.brandTagline}>Fleet intelligence — <span style={styles.brandTaglineRed}>built on the road.</span></p>
        </div>
        <div style={styles.headerRight}><StatusModule online={true} poweredBySrc="/brand/iation-core-light.jpg" poweredByAlt="iAtion Core" infinitySrc="/brand/ket-infinity.jpg" /></div>
      </header>
      <div style={styles.body}>
        <aside style={styles.sidebar}>
          <div style={styles.sidebarHeader}><div style={styles.sidebarTitle}>{shellTitle}</div><div style={styles.sidebarSub}>{eyebrow}</div></div>
          {mode === "carrier" && pathname === "/carrier" ? (
            <div style={styles.navGroup}>
              <div style={styles.navGroupLabel}>Establishment</div>
              <div style={styles.navList}>
                {carrierEstablishment.map((section) => {
                  const isActiveSection = section.key === activeCarrierSection.key;
                  return (
                    <div key={section.key} style={{ display: "grid", gap: 8 }}>
                      <Link href={`/carrier?module=${section.key}&command=${section.commands[0].key}`} style={{ ...styles.navLink, background: isActiveSection ? "linear-gradient(135deg, rgba(28,54,100,0.95) 0%, rgba(15,31,60,0.95) 100%)" : "rgba(18,29,54,0.8)", border: isActiveSection ? "1px solid rgba(126,173,255,0.4)" : "1px solid rgba(77,184,255,0.12)" }}>
                        <span style={styles.navSignal} />
                        <span>{section.title}</span>
                      </Link>
                      {isActiveSection ? (
                        <div style={{ marginLeft: 14, display: "grid", gap: 8 }}>
                          {section.commands.map((command) => {
                            const isActiveCommand = command.key === activeCarrierCommand;
                            return (
                              <Link key={command.key} href={`/carrier?module=${section.key}&command=${command.key}`} style={{ display: "block", textDecoration: "none", padding: "10px 12px", borderRadius: 10, background: isActiveCommand ? "rgba(28,54,100,0.9)" : "rgba(7,13,24,0.85)", border: isActiveCommand ? "1px solid rgba(126,173,255,0.35)" : "1px solid rgba(110,160,255,0.18)", color: "#e8edf7", fontSize: 13 }}>
                                {command.label}
                              </Link>
                            );
                          })}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            carrierNavigation.map((group) => {
              const visibleItems = group.items.filter((item) => !("feature" in item) || hasFeature(tier, String(item.feature), customFeatures));
              if (visibleItems.length === 0) return null;
              return (
                <div key={group.label} style={styles.navGroup}>
                  <div style={styles.navGroupLabel}>{group.label}</div>
                  <div style={styles.navList}>
                    {visibleItems.map((item) => (
                      <Link key={("href" in item ? item.href : item.path)} href={("href" in item ? item.href : item.path)} style={styles.navLink}>
                        <span style={styles.navSignal} />
                        <span>{item.label}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })
          )}
        </aside>
        <main style={styles.main}>
          <section style={styles.heroPanel}><div style={styles.heroPanelInner}><div style={styles.heroEyebrow}>{heroEyebrow}</div><div style={styles.heroHeadline}>{heroHeadline}</div><div style={styles.heroText}>{heroText}</div></div></section>
          <section style={styles.contentPanel}>{children}</section>
        </main>
      </div>
    </div>
  );
}

const styles: Record<string, React.CSSProperties> = {
  appBg: { minHeight: "100vh", background: "radial-gradient(circle at top, rgba(31,66,140,0.22) 0%, rgba(8,12,24,1) 38%, rgba(5,8,18,1) 100%)", color: "#f5f7fb", fontFamily: "Arial, Helvetica, sans-serif", position: "relative", overflow: "hidden" },
  bgGrid: { position: "fixed", inset: 0, pointerEvents: "none", backgroundImage: "linear-gradient(rgba(77, 184, 255, 0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(77, 184, 255, 0.06) 1px, transparent 1px)", backgroundSize: "28px 28px", maskImage: "linear-gradient(to bottom, rgba(0,0,0,0.75), rgba(0,0,0,0.12))" },
  bgGlowBlue: { position: "fixed", width: 500, height: 500, top: -120, left: "28%", borderRadius: "50%", background: "radial-gradient(circle, rgba(77,184,255,0.18) 0%, rgba(77,184,255,0) 70%)", pointerEvents: "none", filter: "blur(18px)" },
  bgGlowRed: { position: "fixed", width: 460, height: 460, top: 10, right: -80, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,43,43,0.16) 0%, rgba(255,43,43,0) 72%)", pointerEvents: "none", filter: "blur(20px)" },
  header: { position: "relative", zIndex: 2, display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 24, padding: "28px 32px 18px", borderBottom: "1px solid rgba(77,184,255,0.16)", background: "linear-gradient(180deg, rgba(8,12,24,0.9) 0%, rgba(8,12,24,0.64) 100%)", backdropFilter: "blur(10px)" },
  brandTopRow: { display: "flex", alignItems: "center", gap: 12, marginBottom: 8 },
  versionBadge: { display: "inline-flex", alignItems: "center", padding: "6px 12px", borderRadius: 999, fontSize: 12, letterSpacing: 1.2, fontWeight: 700, color: "#fff", background: "linear-gradient(135deg, rgba(110,0,0,0.95) 0%, rgba(190,20,20,0.95) 100%)", border: "1px solid rgba(255,43,43,0.45)", boxShadow: "0 0 24px rgba(255,43,43,0.18)" },
  brandTitle: { margin: 0, fontSize: 52, lineHeight: 0.95, fontWeight: 900, letterSpacing: -2, background: "linear-gradient(180deg, #ffffff 0%, #dfe6f7 48%, #8f98ad 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  brandTagline: { margin: "10px 0 0", fontSize: 18, fontStyle: "italic", color: "#f5f7fb", letterSpacing: 0.3 },
  brandTaglineRed: { color: "#ff2b2b" },
  headerRight: { display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "flex-end" },
  statusCard: { minWidth: 170, padding: "12px 14px", borderRadius: 14, background: "rgba(11,16,32,0.72)", border: "1px solid rgba(77,184,255,0.22)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.03), 0 0 18px rgba(77,184,255,0.08)" },
  statusLabel: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1.3, color: "#a8b3c7", marginBottom: 4 },
  statusValue: { fontSize: 18, fontWeight: 700, color: "#f5f7fb" },
  body: { position: "relative", zIndex: 2, display: "flex", alignItems: "stretch", minHeight: "calc(100vh - 158px)" },
  sidebar: { width: 290, borderRight: "1px solid rgba(77,184,255,0.16)", background: "linear-gradient(180deg, rgba(10,15,30,0.92) 0%, rgba(8,12,24,0.88) 100%)", padding: 20, backdropFilter: "blur(12px)", overflowY: "auto" },
  sidebarHeader: { marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid rgba(255,43,43,0.15)" },
  sidebarTitle: { fontSize: 18, fontWeight: 800, color: "#f5f7fb", marginBottom: 6 },
  sidebarSub: { fontSize: 12, color: "#a8b3c7", lineHeight: 1.5 },
  navGroup: { marginBottom: 20 },
  navGroupLabel: { marginBottom: 10, fontSize: 11, color: "#7ef9ff", textTransform: "uppercase", letterSpacing: 1.4, fontWeight: 800 },
  navList: { display: "grid", gap: 8 },
  navLink: { display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", borderRadius: 12, textDecoration: "none", color: "#d7e3ff", background: "rgba(18,29,54,0.8)", border: "1px solid rgba(77,184,255,0.12)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)" },
  navSignal: { width: 8, height: 8, borderRadius: "50%", background: "#ff2b2b", boxShadow: "0 0 10px rgba(255,43,43,0.8)", flexShrink: 0 },
  main: { flex: 1, padding: 24, display: "grid", gap: 18 },
  heroPanel: { borderRadius: 22, padding: 1, background: "linear-gradient(135deg, rgba(77,184,255,0.26) 0%, rgba(255,43,43,0.22) 50%, rgba(77,184,255,0.18) 100%)", boxShadow: "0 0 30px rgba(77,184,255,0.08)" },
  heroPanelInner: { borderRadius: 21, padding: "22px 24px", background: "linear-gradient(180deg, rgba(9,14,29,0.95) 0%, rgba(12,18,34,0.92) 100%)" },
  heroEyebrow: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#7ef9ff", fontWeight: 800, marginBottom: 8 },
  heroHeadline: { fontSize: 28, fontWeight: 900, lineHeight: 1.1, marginBottom: 8, background: "linear-gradient(180deg, #ffffff 0%, #dfe6f7 48%, #8f98ad 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroText: { fontSize: 14, lineHeight: 1.6, color: "#a8b3c7", maxWidth: 760 },
  contentPanel: { minHeight: 420, borderRadius: 22, padding: 24, background: "rgba(11,16,32,0.76)", border: "1px solid rgba(77,184,255,0.18)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.025), 0 0 26px rgba(77,184,255,0.05)", backdropFilter: "blur(12px)" },
};
