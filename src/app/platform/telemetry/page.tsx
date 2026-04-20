import fs from "fs";
import path from "path";
import Link from "next/link";

export const implementation = "scaffolded";

function getImplementationStatus(filePath: string) {
  try {
    const content = fs.readFileSync(filePath, "utf-8");

    if (content.includes('implementation = "production"')) return "production";
    if (content.includes('implementation = "active"')) return "active";
    if (content.includes('implementation = "wired"')) return "wired";
    return "scaffolded";
  } catch {
    return "scaffolded";
  }
}

const basePath = path.join(process.cwd(), "src/app/platform/telemetry");

const telemetryCards = [
  {
    eyebrow: "Telemetry",
    title: "Baselines",
    description:
      "Project state snapshots, version anchors, and structural checkpoints.",
    href: "/platform/telemetry/baselines",
    file: "baselines/page.tsx",
  },
  {
    eyebrow: "Telemetry",
    title: "Sessions",
    description:
      "Tracked build sessions, execution blocks, and work logging surfaces.",
    href: "/platform/telemetry/sessions",
    file: "sessions/page.tsx",
  },
  {
    eyebrow: "Telemetry",
    title: "Metrics",
    description:
      "System telemetry analytics, measurement surfaces, and technical signals.",
    href: "/platform/telemetry/metrics",
    file: "metrics/page.tsx",
  },
  {
    eyebrow: "Telemetry",
    title: "Milestones",
    description:
      "Major progress markers, delivery proof points, and system checkpoints.",
    href: "/platform/telemetry/milestones",
    file: "milestones/page.tsx",
  },
].map((card) => ({
  ...card,
  status: getImplementationStatus(path.join(basePath, card.file)),
}));

const scaffoldedCount = telemetryCards.filter(
  (card) => card.status === "scaffolded",
).length;
const activeCount = telemetryCards.filter(
  (card) => card.status === "active",
).length;
const wiredCount = telemetryCards.filter(
  (card) => card.status === "wired",
).length;
const productionCount = telemetryCards.filter(
  (card) => card.status === "production",
).length;
const totalCount = telemetryCards.length;

export default function PlatformTelemetryHomePage() {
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
          Platform Telemetry
        </div>

        <h2
          style={{
            margin: 0,
            fontSize: 34,
            lineHeight: 1.05,
            color: "#f5f7fb",
          }}
        >
          Telemetry Control Surface
        </h2>

        <p
          style={{
            marginTop: 10,
            color: "#a8b3c7",
            lineHeight: 1.7,
            maxWidth: 880,
          }}
        >
          Manage baseline snapshots, tracked sessions, telemetry metrics, and
          milestone proof points from the platform subsystem.
        </p>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
          gap: 16,
        }}
      >
        <div
          style={{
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
              color: "#7ef9ff",
              fontWeight: 800,
            }}
          >
            Progress
          </div>
          <div style={{ fontSize: 20, fontWeight: 800 }}>
            {activeCount} Active / {totalCount}
          </div>
          <div style={{ fontSize: 13, color: "#a8b3c7" }}>
            {scaffoldedCount} scaffolded, {wiredCount} wired, {productionCount}{" "}
            production.
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: 16,
        }}
      >
        {telemetryCards.map((card) => (
          <Link
            key={card.href}
            href={card.href}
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
                color:
                  card.status === "production"
                    ? "#7ef9ff"
                    : card.status === "active"
                      ? "#7ef9ff"
                      : card.status === "wired"
                        ? "#ffcc66"
                        : "#ff2b2b",
                fontWeight: 800,
              }}
            >
              {card.eyebrow} · {card.status}
            </div>

            <div style={{ fontSize: 20, fontWeight: 800 }}>{card.title}</div>

            <div style={{ fontSize: 13, color: "#a8b3c7" }}>
              {card.description}
            </div>

            <div style={{ fontSize: 12, color: "#7ef9ff" }}>{card.href}</div>
          </Link>
        ))}
      </div>
    </div>
  );
}
