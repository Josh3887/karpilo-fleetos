"use client";

import AppShell from "@/components/layout/AppShell";
import Image from "next/image";
import Link from "next/link";

const primaryButton: React.CSSProperties = {
  textDecoration: "none",
  padding: "12px 18px",
  borderRadius: 12,
  background: "linear-gradient(135deg, rgba(200,36,24,0.98) 0%, rgba(120,0,0,0.96) 100%)",
  color: "#fff",
  fontWeight: 800,
  border: "1px solid rgba(255,90,61,0.55)",
  boxShadow: "0 0 24px rgba(255,43,43,0.18)",
};

const secondaryButton: React.CSSProperties = {
  textDecoration: "none",
  padding: "12px 18px",
  borderRadius: 12,
  background: "rgba(34,46,78,0.94)",
  color: "#f5f7fb",
  fontWeight: 800,
  border: "1px solid rgba(77,184,255,0.22)",
};

const panelStyle: React.CSSProperties = {
  borderRadius: 18,
  padding: 20,
  background: "rgba(15,21,38,0.82)",
  border: "1px solid rgba(255,255,255,0.08)",
  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.02)",
};

const storyBlockStyle: React.CSSProperties = {
  ...panelStyle,
  display: "grid",
  gap: 14,
};

function BrandImageCard({
  src,
  alt,
  title,
  body,
  height = 220,
}: {
  src: string;
  alt: string;
  title: string;
  body: string;
  height?: number;
}) {
  return (    
    <div style={{ ...panelStyle, display: "grid", gap: 14 }}>
      <div
        style={{
          position: "relative",
          width: "100%",
          height,
          borderRadius: 16,
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.08)",
          background: "rgba(7,10,18,0.72)",
        }}
      >
        <Image src={src} alt={alt} fill style={{ objectFit: "cover" }} />
        <div
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(180deg, rgba(0,0,0,0.04) 0%, rgba(0,0,0,0.18) 56%, rgba(0,0,0,0.52) 100%)",
          }}
        />
      </div>
      <div style={{ fontSize: 18, fontWeight: 800, color: "#f5f7fb" }}>{title}</div>
      <div style={{ color: "#d7deec", lineHeight: 1.7 }}>{body}</div>
    </div>
  );
}

function EntryCard({
  title,
  href,
  body,
  eyebrow,
}: {
  title: string;
  href: string;
  body: string;
  eyebrow: string;
}) {
  return (
    <Link
      href={href}
      style={{
        ...panelStyle,
        textDecoration: "none",
        display: "grid",
        gap: 10,
        background:
          "linear-gradient(180deg, rgba(16,22,40,0.92) 0%, rgba(12,18,34,0.82) 100%)",
      }}
    >
      <div
        style={{
          fontSize: 11,
          textTransform: "uppercase",
          letterSpacing: 1.4,
          color: "#7ef9ff",
          fontWeight: 800,
        }}
      >
        {eyebrow}
      </div>
      <div style={{ fontSize: 24, fontWeight: 900, color: "#f5f7fb" }}>{title}</div>
      <div style={{ color: "#d7deec", lineHeight: 1.7 }}>{body}</div>
      <div style={{ color: "#ff9082", fontWeight: 800 }}>Enter</div>
    </Link>
  );
}

export default function HomePage() {
  return (
    <AppShell mode="access">
    
      <div style={{ display: "grid", gap: 20 }}>
        <section
          style={{
            borderRadius: 22,
            overflow: "hidden",
            border: "1px solid rgba(77,184,255,0.18)",
            background:
              "linear-gradient(135deg, rgba(12,18,34,0.96) 0%, rgba(18,25,44,0.96) 45%, rgba(36,14,14,0.92) 100%)",
            boxShadow: "0 0 28px rgba(77,184,255,0.08)",
          }}
        >
          <div style={{ padding: 24, display: "grid", gap: 18 }}>
            <div style={{ display: "grid", gridTemplateColumns: "1.35fr 1fr", gap: 18 }}>
              <div style={{ ...panelStyle, display: "grid", gap: 18 }}>
                <div
                  style={{
                    fontSize: 11,
                    textTransform: "uppercase",
                    letterSpacing: 1.4,
                    color: "#b7ffcf",
                    fontWeight: 800,
                  }}
                >
                  Welcome Surface
                </div>

                <div
                  style={{
                    fontSize: 42,
                    lineHeight: 0.96,
                    fontWeight: 900,
                    color: "#f5f7fb",
                    maxWidth: 720,
                  }}
                >
                  Karpilo FleetOS
                </div>

                <div
                  style={{
                    fontSize: 24,
                    lineHeight: 1.15,
                    fontWeight: 700,
                    color: "#dfe8ff",
                  }}
                >
                  Fleet intelligence — built on the road.
                </div>

                <div
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 10,
                    width: "fit-content",
                    padding: "8px 12px",
                    borderRadius: 999,
                    border: "1px solid rgba(77,184,255,0.24)",
                    background: "rgba(8,14,28,0.68)",
                    color: "#7ef9ff",
                    fontWeight: 800,
                    letterSpacing: 0.4,
                  }}
                >
                  System governed by iAtion™ Core
                </div>

                <div style={{ display: "grid", gap: 14, color: "#d7deec", lineHeight: 1.8 }}>
                  <div>
                    Before there was structure, there was survival. Miles turned into years. Experience
                    turned into instinct. And everything that worked depended on memory, correction, and
                    people holding it together in real time.
                  </div>

                  <div>
                    That works until it doesn’t. Until one missed detail becomes ten problems. Until the
                    operation stops running forward and starts chasing what broke behind it.
                  </div>

                  <div>
                    Karpilo FleetOS was built from that realization. Not as software for the sake of
                    software, but as a controlled operating environment built to carry drivers,
                    equipment, compliance, financials, communication, and decision-making inside one
                    connected system.
                  </div>

                  <div>
                    Built by <strong>Karpilo Endeavor Technologies</strong>, this environment exists at
                    the intersection of legacy, execution, and structure. It is rooted in the
                    understanding that imagination means nothing until it becomes action — and action
                    means nothing if it cannot hold under pressure.
                  </div>

                  <div>
                    That principle is <strong>iAtion™</strong>. The execution layer behind it is{" "}
                    <strong>iAtion™ Core</strong>. Together, they define how systems are imagined,
                    structured, and made operational.
                  </div>

                  <div>
                    This is the front door to that system. The side rail moves you into mockups, demos,
                    and operating environments. The story here explains why they exist.
                  </div>
                </div>

                <div
                  style={{
                    display: "flex",
                    gap: 12,
                    flexWrap: "wrap",
                    alignItems: "center",
                  }}
                >
                  <Link href="/access" style={primaryButton}>
                    Enter Access
                  </Link>

                  <Link href="/demo/tier-1" style={secondaryButton}>
                    Explore Demo
                  </Link>

                  <Link href="/simulation" style={secondaryButton}>
                    Open Simulation
                  </Link>

                  <Link href="/carrier" style={secondaryButton}>
                    Tenant Entry
                  </Link>
                </div>

                <div
                  style={{
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    paddingTop: 16,
                    color: "#f5f7fb",
                    fontSize: 18,
                    fontWeight: 700,
                    lineHeight: 1.6,
                  }}
                >
                  “We don’t follow paths. We define them.”
                </div>
              </div>

              <div style={{ display: "grid", gap: 18 }}>
                <div
                  style={{
                    borderRadius: 18,
                    minHeight: 420,
                    position: "relative",
                    overflow: "hidden",
                    border: "1px solid rgba(255,255,255,0.08)",
                    background: "rgba(7,10,18,0.72)",
                  }}
                >
                  <Image
                    src="/brand/fleetos-hero.jpg"
                    alt="Karpilo FleetOS hero"
                    fill
                    style={{ objectFit: "cover" }}
                    priority
                  />
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.22) 38%, rgba(0,0,0,0.58) 100%)",
                    }}
                  />
                  <div
                    style={{
                      position: "absolute",
                      left: 18,
                      right: 18,
                      bottom: 18,
                      borderRadius: 14,
                      border: "1px solid rgba(255,255,255,0.08)",
                      background: "rgba(9,14,29,0.7)",
                      backdropFilter: "blur(10px)",
                      padding: 16,
                      display: "grid",
                      gap: 8,
                    }}
                  >
                    <div
                      style={{
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: 1.4,
                        color: "#7ef9ff",
                        fontWeight: 800,
                      }}
                    >
                      System Identity
                    </div>
                    <div style={{ fontSize: 28, fontWeight: 900, color: "#f5f7fb" }}>
                      Karpilo FleetOS
                    </div>
                    <div style={{ color: "#d7deec", lineHeight: 1.65 }}>
                      Fleet intelligence built from operational reality and governed through iAtion™
                      Core.
                    </div>
                  </div>
                </div>

                <div style={{ ...panelStyle, display: "grid", gap: 12 }}>
                  <div
                    style={{
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: 1.4,
                      color: "#7ef9ff",
                      fontWeight: 800,
                    }}
                  >
                    System Stack
                  </div>

                  <div style={{ display: "grid", gap: 10 }}>
                    <div
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: "rgba(8,14,28,0.66)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div style={{ color: "#f5f7fb", fontWeight: 800, marginBottom: 6 }}>
                        Karpilo Endeavor Technologies
                      </div>
                      <div style={{ color: "#d7deec", lineHeight: 1.7 }}>
                        Builder, authority layer, and systems origin.
                      </div>
                    </div>

                    <div
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: "rgba(8,14,28,0.66)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div style={{ color: "#f5f7fb", fontWeight: 800, marginBottom: 6 }}>
                        iAtion™
                      </div>
                      <div style={{ color: "#d7deec", lineHeight: 1.7 }}>
                        The philosophy where imagination transforms into action.
                      </div>
                    </div>

                    <div
                      style={{
                        padding: 14,
                        borderRadius: 14,
                        background: "rgba(8,14,28,0.66)",
                        border: "1px solid rgba(255,255,255,0.06)",
                      }}
                    >
                      <div style={{ color: "#f5f7fb", fontWeight: 800, marginBottom: 6 }}>
                        iAtion™ Core
                      </div>
                      <div style={{ color: "#d7deec", lineHeight: 1.7 }}>
                        The execution layer that turns structure into system behavior.
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <BrandImageCard
                src="/brand/ket-logo.jpg"
                alt="Karpilo Endeavor Technologies"
                title="Karpilo Endeavor Technologies"
                body="The authority behind the operating system. The builder of the environment, the brand, and the path that connects ambition to execution."
                height={260}
              />

              <BrandImageCard
                src="/brand/iation.jpg"
                alt="iAtion philosophy"
                title="iAtion™"
                body="Not a feature. Not a tool. A governing principle that forces imagination to become intentional creation through action."
                height={260}
              />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18 }}>
              <BrandImageCard
                src="/brand/iation-core-dark.jpg"
                alt="iAtion Core"
                title="iAtion™ Core"
                body="The unseen execution layer. It sits beneath the system, enforcing structure, logic, and operational continuity."
                height={280}
              />

              <BrandImageCard
                src="/brand/ket-paths.jpg"
                alt="Defined paths"
                title="Legacy Through Structure"
                body="This system was not built to follow what exists. It was built to define what should exist next — and make it operational."
                height={280}
              />
            </div>

            <div style={storyBlockStyle}>
              <div
                style={{
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: 1.4,
                  color: "#b7ffcf",
                  fontWeight: 800,
                }}
              >
                Welcome Message
              </div>

              <div
                style={{
                  fontSize: 28,
                  lineHeight: 1.12,
                  fontWeight: 900,
                  color: "#f5f7fb",
                }}
              >
                This is not a demo page pretending to be a system. This is the system introducing
                itself before you enter it.
              </div>

              <div style={{ color: "#d7deec", lineHeight: 1.8 }}>
                Karpilo FleetOS begins here because systems should introduce their purpose before they
                ask for trust. This welcome surface exists to explain how the vision became structure,
                how the structure became operation, and why the path forward is already mapped before
                the first click is made.
              </div>

              <div style={{ color: "#d7deec", lineHeight: 1.8 }}>
                The side rail moves into controlled mockups and operating surfaces. The role of this
                page is to establish the legacy behind them: built from the road, built from real
                pressure, and built to become something that outlasts memory, patchwork, and
                improvisation.
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 18 }}>
              <EntryCard
                title="Access"
                href="/access"
                eyebrow="Verified Entry"
                body="Credentialed entry into the operating environment, access routing, and authorized system flow."
              />
              <EntryCard
                title="Demo"
                href="/demo/tier-1"
                eyebrow="Mock Environments"
                body="Explore feature mockups, tiered capability paths, and controlled views into the OS structure."
              />
              <EntryCard
                title="Carrier"
                href="/carrier"
                eyebrow="Tenant Operations"
                body="Move into tenant-facing company operations, role assignments, drivers, and managed fleet control."
              />
              <EntryCard
                title="Simulation"
                href="/simulation"
                eyebrow="System Preview"
                body="Inspect scenario modeling, interaction behavior, and the execution logic shaping the operating environment."
              />
            </div>
          </div>
        </section>

<div style={{display:"grid",gap:18,marginTop:20}}><div style={{borderRadius:18,padding:20,background:"rgba(15,21,38,0.82)",border:"1px solid rgba(255,255,255,0.08)"}}><div style={{fontSize:11,textTransform:"uppercase",letterSpacing:1.4,color:"#7ef9ff",fontWeight:800}}><a href="/legal">Legal</a> · <a href="/licensing">Licensing</a> · <a href="/api-docs">API</a></div><div style={{color:"#d7deec",lineHeight:1.8}}>Karpilo FleetOS is a controlled operating environment developed by Karpilo Endeavor Technologies. Access, usage, API interaction, and system behavior are governed by role, authorization, and system configuration. iAtion™ and iAtion™ Core represent the execution philosophy and system layer where imagination becomes structured action. All interface structures, naming systems, workflows, and visual assets are proprietary. © 2026 Joshua J. Karpilo. All rights reserved.</div></div></div>
      </div>
    

    </AppShell>
  );
}