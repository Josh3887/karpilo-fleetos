"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { carrierEstablishment } from "@/config/carrier/establishment";

function CarrierControlCenterContent() {
  const searchParams = useSearchParams();
  const moduleParam = searchParams.get("module") ?? "regulatory";
  const commandParam = searchParams.get("command") ?? "entity";

  const activeSection =
    carrierEstablishment.find((section) => section.key === moduleParam) ??
    carrierEstablishment[0];
  const activeCommand =
    activeSection.commands.find((command) => command.key === commandParam) ??
    activeSection.commands[0];

  return (
    <main
      style={{
        minHeight: "100vh",
        background:
          "radial-gradient(circle at top, rgba(27,52,96,0.35) 0%, rgba(5,10,20,1) 55%, rgba(2,6,14,1) 100%)",
        color: "#e8edf7",
        padding: "40px 24px 72px",
      }}
    >
      <div
        style={{ maxWidth: 1400, margin: "0 auto", display: "grid", gap: 24 }}
      >
        <section
          style={{
            border: "1px solid rgba(110,160,255,0.22)",
            background: "rgba(10,16,28,0.82)",
            boxShadow: "0 18px 50px rgba(0,0,0,0.35)",
            borderRadius: 24,
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "28px 28px 20px",
              borderBottom: "1px solid rgba(110,160,255,0.16)",
              background:
                "linear-gradient(135deg, rgba(12,22,40,0.98) 0%, rgba(18,34,62,0.92) 100%)",
            }}
          >
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "8px 12px",
                borderRadius: 999,
                background: "rgba(60,110,210,0.14)",
                border: "1px solid rgba(110,160,255,0.2)",
                fontSize: 12,
                letterSpacing: 1.4,
                textTransform: "uppercase",
                color: "#9ebcff",
                marginBottom: 16,
              }}
            >
              Carrier Establishment
            </div>
            <h1
              style={{
                margin: 0,
                fontSize: "clamp(2rem, 4vw, 3.6rem)",
                lineHeight: 1.05,
                letterSpacing: "-0.04em",
                color: "#f5f8ff",
              }}
            >
              {activeSection.title}
            </h1>
            <p
              style={{
                margin: "16px 0 0",
                maxWidth: 900,
                fontSize: 18,
                lineHeight: 1.65,
                color: "rgba(232,237,247,0.82)",
              }}
            >
              {activeSection.description}
            </p>
          </div>
          <div style={{ padding: 28, display: "grid", gap: 20 }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: 18,
              }}
            >
              <div
                style={{
                  padding: 18,
                  borderRadius: 18,
                  border: "1px solid rgba(110,160,255,0.14)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <h2 style={{ margin: 0, fontSize: 20, color: "#f5f8ff" }}>
                  Active Command
                </h2>
                <p
                  style={{
                    margin: "12px 0 0",
                    lineHeight: 1.7,
                    color: "rgba(232,237,247,0.78)",
                  }}
                >
                  {activeCommand.label}
                </p>
                <p
                  style={{
                    margin: "8px 0 0",
                    lineHeight: 1.7,
                    color: "rgba(232,237,247,0.62)",
                  }}
                >
                  {activeCommand.description}
                </p>
              </div>
              <div
                style={{
                  padding: 18,
                  borderRadius: 18,
                  border: "1px solid rgba(110,160,255,0.14)",
                  background: "rgba(255,255,255,0.02)",
                }}
              >
                <h2 style={{ margin: 0, fontSize: 20, color: "#f5f8ff" }}>
                  Action Rail
                </h2>
                <div style={{ marginTop: 12, display: "grid", gap: 10 }}>
                  {activeCommand.actions.map((action) => (
                    <div
                      key={action}
                      style={{
                        padding: "12px 14px",
                        borderRadius: 14,
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid rgba(110,160,255,0.1)",
                        color: "rgba(232,237,247,0.84)",
                        lineHeight: 1.55,
                      }}
                    >
                      {action}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}


export default function CarrierControlCenter() { return (<Suspense fallback={<div>Loading carrier control center...</div>}><CarrierControlCenterContent /></Suspense>); }
