"use client";

import Link from "next/link";
import { usePathname, useParams } from "next/navigation";
import { leasedFleetNavigation } from "@/config/navigation/leasedFleet";
import { hasFeature } from "@/lib/config/features/hasFeature";

export default function LeasedFleetShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const params = useParams();
  const tenantSlug = String(params.tenantSlug || "demo");
  const leasedFleetSlug = String(params.leasedFleetSlug || "fleet-a");
  const baseHref = `/carrier/${tenantSlug}/leased-fleet/${leasedFleetSlug}`;
  const tier = typeof window !== "undefined" ? localStorage.getItem("tier") || "leased-fleet" : "leased-fleet";
  const customFeatures = typeof window !== "undefined" ? JSON.parse(localStorage.getItem("customFeatures") || "[]") : [];

  return (
    <div style={{ minHeight: "100vh", display: "flex", background: "#050812", color: "#f5f7fb", fontFamily: "Arial, Helvetica, sans-serif" }}>
      <aside style={{ width: 290, borderRight: "1px solid rgba(77,184,255,0.16)", background: "linear-gradient(180deg, rgba(10,15,30,0.92) 0%, rgba(8,12,24,0.88) 100%)", padding: 20 }}>
        <div style={{ marginBottom: 18, paddingBottom: 14, borderBottom: "1px solid rgba(255,43,43,0.15)" }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 6 }}>Leased Fleet Rail</div>
          <div style={{ fontSize: 12, color: "#a8b3c7", lineHeight: 1.5 }}>Scoped fleet operations under tenant umbrella.</div>
        </div>
        {leasedFleetNavigation.map((group) => {
          const visibleItems = group.items.filter((item) => hasFeature(tier, item.feature, customFeatures));
          if (visibleItems.length === 0) return null;
          return (
            <div key={group.label} style={{ marginBottom: 20 }}>
              <div style={{ marginBottom: 10, fontSize: 11, color: "#7ef9ff", textTransform: "uppercase", letterSpacing: 1.4, fontWeight: 800 }}>{group.label}</div>
              <div style={{ display: "grid", gap: 8 }}>
                {visibleItems.map((item) => {
                  const href = `${baseHref}${item.path}`;
                  const active = href === baseHref ? pathname === href : pathname.startsWith(href);
                  return (
                    <Link key={href} href={href} style={{ display: "flex", alignItems: "center", gap: 10, padding: "11px 12px", borderRadius: 12, textDecoration: "none", color: "#d7e3ff", background: active ? "rgba(34,52,96,0.95)" : "rgba(18,29,54,0.8)", border: "1px solid rgba(77,184,255,0.12)" }}>
                      <span style={{ width: 8, height: 8, borderRadius: "50%", background: active ? "#7ef9ff" : "#ff2b2b", boxShadow: active ? "0 0 12px rgba(126,249,255,0.75)" : "0 0 10px rgba(255,43,43,0.8)", flexShrink: 0 }} />
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </div>
            </div>
          );
        })}
      </aside>
      <main style={{ flex: 1, padding: 24, display: "grid", gap: 18 }}>
        <section style={{ borderRadius: 22, padding: 1, background: "linear-gradient(135deg, rgba(77,184,255,0.26) 0%, rgba(255,43,43,0.22) 50%, rgba(77,184,255,0.18) 100%)" }}>
          <div style={{ borderRadius: 21, padding: "22px 24px", background: "linear-gradient(180deg, rgba(9,14,29,0.95) 0%, rgba(12,18,34,0.92) 100%)" }}>
            <div style={{ fontSize: 11, textTransform: "uppercase", letterSpacing: 1.5, color: "#7ef9ff", fontWeight: 800, marginBottom: 8 }}>Leased Fleet Command Surface</div>
            <div style={{ fontSize: 28, fontWeight: 900, lineHeight: 1.1, marginBottom: 8 }}>Scoped autonomy under tenant control.</div>
            <div style={{ fontSize: 14, lineHeight: 1.6, color: "#a8b3c7", maxWidth: 760 }}>Operate dispatch, loads, drivers, equipment, and settlements within the leased-fleet boundary authorized by the parent tenant.</div>
          </div>
        </section>
        <section style={{ minHeight: 420, borderRadius: 22, padding: 24, background: "rgba(11,16,32,0.76)", border: "1px solid rgba(77,184,255,0.18)" }}>{children}</section>
      </main>
    </div>
  );
}
