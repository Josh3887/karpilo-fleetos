import Link from "next/link";
import { listProjectBaselines } from "@/lib/telemetry/projectBaselines";
async function getLatestMetric(supabase: any) {
  const { data } = await supabase
    .from("build_telemetry")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data ?? null;
}
async function getLatestMilestone(supabase: any) {
  const { data } = await supabase
    .from("build_milestones")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(1)
    .maybeSingle();
  return data ?? null;
}
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

const telemetryCards = [
  {
    title: "Baselines",
    href: "/platform/telemetry/baselines",
    description:
      "Project state snapshots, version anchors, and structural checkpoints.",
  },
  {
    title: "Sessions",
    href: "/platform/telemetry/sessions",
    description:
      "Tracked build sessions, execution blocks, and work logging surfaces.",
  },
  {
    title: "Metrics",
    href: "/platform/telemetry/metrics",
    description:
      "System telemetry analytics, measurement surfaces, and technical signals.",
  },
  {
    title: "Milestones",
    href: "/platform/telemetry/milestones",
    description:
      "Major progress markers, delivery proof points, and system checkpoints.",
  },
];

type SessionReference = {
  id: string;
  title: string | null;
  session_code: string | null;
  status: string | null;
  work_type: string | null;
  domain: string | null;
};

export default async function PlatformTelemetryHomePage() {
  const baselines = await listProjectBaselines(1);
  const latestBaseline = baselines[0] ?? null;
  const supabase = createServerSupabaseClient("public");
  const latestMetric = await getLatestMetric(supabase);
  const latestMilestone = await getLatestMilestone(supabase);

  let latestSession: SessionReference | null = null;

  if (latestBaseline?.session_id) {
    const supabase = createServerSupabaseClient("public");
    const { data } = await supabase
      .from("build_sessions")
      .select("id, title, session_code, status, work_type, domain")
      .eq("id", latestBaseline.session_id)
      .maybeSingle();

    latestSession = (data as SessionReference | null) ?? null;
  }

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
          Session-linked baseline, metrics, milestone, and work-surface
          telemetry for the platform subsystem.
        </p>
      </div>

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
          Latest Reference
        </div>

        <div style={{ fontSize: 20, fontWeight: 800, color: "#f5f7fb" }}>
          {latestSession?.session_code ?? "No session reference yet"}
        </div>

        <div style={{ fontSize: 13, color: "#a8b3c7" }}>
          {latestBaseline
            ? `${latestBaseline.name} • ${latestBaseline.version_label ?? "—"} • ${latestBaseline.git_branch ?? "—"}`
            : "No baseline snapshot found."}
        </div>

        <div style={{ fontSize: 12, color: "#d7e3ff" }}>
          {latestSession
            ? `${latestSession.title ?? "Session"} • ${latestSession.work_type ?? "—"} • ${latestSession.domain ?? "—"} • ${latestSession.status ?? "—"}`
            : "No linked session loaded."}
        </div>

        <div style={{ fontSize: 12, color: "#7ef9ff" }}>
          {latestBaseline
            ? `Files ${latestBaseline.total_files ?? 0} • Routes ${latestBaseline.total_routes ?? 0} • Components ${latestBaseline.total_components ?? 0}`
            : "Awaiting telemetry data"}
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
                color: "#7ef9ff",
                fontWeight: 800,
              }}
            >
              Telemetry
            </div>

            <div style={{ fontSize: 20, fontWeight: 800 }}>{card.title}</div>

            <div style={{ fontSize: 13, color: "#a8b3c7" }}>
              {card.title === "Baselines"
                ? latestBaseline
                  ? `${latestBaseline.name} • ${latestBaseline.version_label ?? "—"}`
                  : "No baseline"
                : card.title === "Sessions"
                  ? latestSession
                    ? `${latestSession.session_code ?? "—"}`
                    : "No session"
                  : card.title === "Metrics"
                    ? latestMetric
                      ? `${latestMetric.files_changed ?? 0} files • ${latestMetric.net_lines_changed ?? 0} net`
                      : "No metrics"
                    : card.title === "Milestones"
                      ? latestMilestone
                        ? `${latestMilestone.title ?? "Milestone"} • Impact ${latestMilestone.impact_score ?? "—"}`
                        : "No milestones"
                      : ""}
            </div>

            <div style={{ fontSize: 12, color: "#7ef9ff" }}>{card.href}</div>
          </Link>
        ))}
      </div>
    </div>
  );
  <div
    style={{
      borderRadius: 18,
      padding: 14,
      background: "rgba(18,29,54,0.6)",
      border: "1px solid rgba(77,184,255,0.12)",
      fontSize: 11,
      color: "#a8b3c7",
      lineHeight: 1.6,
    }}
  >
    <strong style={{ color: "#7ef9ff" }}>Session Key</strong>
    <br />
    PLTFRM = Domain • 14 = Command • 4 = Subcommand • CMPLT = Complete • M# =
    Milestones • ACT = Active • PRD = Production • J# = Job
  </div>;
}
