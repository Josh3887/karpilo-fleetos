"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { platformNavigation } from "@/config/navigation/platform";
import { SYSTEM_NAME, SYSTEM_VERSION, POWERED_BY_LABEL, POWERED_BY_IMAGE } from "@/config/system";

type PlatformShellProps = {
  title?: string;
  eyebrow?: string;
  children: React.ReactNode;
};

export default function PlatformShell({ title = SYSTEM_NAME, eyebrow = "Developer command home — platform control and system authority.", children }: PlatformShellProps) {
  const pathname = usePathname();
  return (
    <div style={styles.appBg}>
      <div style={styles.bgGrid} />
      <div style={styles.bgGlowBlue} />
      <div style={styles.bgGlowRed} />
      <header style={styles.header}>
        <div>
          <div style={styles.brandTopRow}><span style={styles.versionBadge}>{SYSTEM_VERSION}</span></div>
          <h1 style={styles.brandTitle}>{title}</h1>
          <p style={styles.brandTagline}>Developer command — <span style={styles.brandTaglineRed}>platform authority.</span></p>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.statusCard}>
            <div style={styles.statusLabel}>Powered by</div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <img src={POWERED_BY_IMAGE} alt={POWERED_BY_LABEL} style={{ width: 34, height: 34, objectFit: "cover", borderRadius: 8, border: "1px solid rgba(255,255,255,0.08)" }} />
              <div style={styles.statusValue}>{POWERED_BY_LABEL}</div>
            </div>
          </div>
          <div style={styles.statusCard}><div style={styles.statusLabel}>System</div><div style={styles.statusValue}>Developer Online</div></div>
        </div>
      </header>
      <div style={styles.body}>
        <aside style={styles.sidebar}>
          <div style={styles.sidebarHeader}><div style={styles.sidebarTitle}>Developer Command Rail</div><div style={styles.sidebarSub}>{eyebrow}</div></div>
          {platformNavigation.map((group) => (
            <div key={group.label} style={styles.navGroup}>
              <div style={styles.navGroupLabel}>{group.label}</div>
              <div style={styles.navList}>
                {group.items.map((item) => {
                  const active = pathname.startsWith(item.path);
                  return (
                    <Link key={item.path} href={item.path} style={{ ...styles.navLink, ...(active ? styles.navLinkActive : {}) }}>
                      <span style={{ ...styles.navSignal, ...(active ? styles.navSignalActive : {}) }} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </aside>
        <main style={styles.main}>
          <section style={styles.heroPanel}><div style={styles.heroPanelInner}><div style={styles.heroEyebrow}>Karpilo FleetOS Platform Control</div><div style={styles.heroHeadline}>Platform authority, security, provisioning, and system governance.</div><div style={styles.heroText}>Provision carriers, issue access keys, audit subscriptions, review security posture, and govern the operating system from a dedicated developer command environment.</div></div></section>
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
  navLinkActive: { background: "rgba(34,52,96,0.95)", border: "1px solid rgba(77,184,255,0.28)" },
  navSignal: { width: 8, height: 8, borderRadius: "50%", background: "#ff2b2b", boxShadow: "0 0 10px rgba(255,43,43,0.8)", flexShrink: 0 },
  navSignalActive: { background: "#7ef9ff", boxShadow: "0 0 12px rgba(126,249,255,0.75)" },
  main: { flex: 1, padding: 24, display: "grid", gap: 18 },
  heroPanel: { borderRadius: 22, padding: 1, background: "linear-gradient(135deg, rgba(77,184,255,0.26) 0%, rgba(255,43,43,0.22) 50%, rgba(77,184,255,0.18) 100%)", boxShadow: "0 0 30px rgba(77,184,255,0.08)" },
  heroPanelInner: { borderRadius: 21, padding: "22px 24px", background: "linear-gradient(180deg, rgba(9,14,29,0.95) 0%, rgba(12,18,34,0.92) 100%)" },
  heroEyebrow: { fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#7ef9ff", fontWeight: 800, marginBottom: 8 },
  heroHeadline: { fontSize: 28, fontWeight: 900, lineHeight: 1.1, marginBottom: 8, background: "linear-gradient(180deg, #ffffff 0%, #dfe6f7 48%, #8f98ad 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" },
  heroText: { fontSize: 14, lineHeight: 1.6, color: "#a8b3c7", maxWidth: 760 },
  contentPanel: { minHeight: 420, borderRadius: 22, padding: 24, background: "rgba(11,16,32,0.76)", border: "1px solid rgba(77,184,255,0.18)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.025), 0 0 26px rgba(77,184,255,0.05)", backdropFilter: "blur(12px)" },
};
