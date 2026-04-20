import { createClient } from "@supabase/supabase-js";
import TelemetryHistoryPanel from "@/components/telemetry/TelemetryHistoryPanel";

export const implementation = "active";
export const dynamic = "force-dynamic";

async function getSessions() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { db: { schema: "telemetry" } },
  );

  const { data, error } = await supabase
    .from("build_sessions")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(50);

  if (error) {
    throw new Error(`Failed to load sessions: ${error.message}`);
  }

  return data ?? [];
}

export default async function TelemetrySessionsPage() {
  const sessions = await getSessions();

  const now = Date.now();
  const cutoffMs = 1000 * 60 * 60 * 24 * 2;

  const recent = sessions.filter((s) => {
    const created = new Date(s.created_at).getTime();
    return now - created <= cutoffMs;
  });

  const archivedCount = sessions.length - recent.length;

  const items = recent.map((s) => ({
    id: s.id,
    title: s.title,
    description: s.description ?? null,
    created_at: s.created_at,
    status: s.status ?? null,
    notes: s.notes ?? null,
    metrics: [
      { label: "Domain", value: s.domain },
      { label: "Work Type", value: s.work_type },
      { label: "Subsystem", value: s.subsystem },
      { label: "Started", value: s.started_at },
      { label: "Ended", value: s.ended_at },
      { label: "Duration Minutes", value: s.duration_minutes },
      { label: "Intent", value: s.intent },
      { label: "Result", value: s.result },
      { label: "Blocker", value: s.blocker },
    ],
  }));

  return (
    <TelemetryHistoryPanel
      heading="Telemetry Sessions"
      subheading="Latest session, recent execution log, and archive rollover into automation logs after 48 hours."
      latestLabel="Latest Session"
      recentLabel="Recent Session Log"
      archivedCount={archivedCount}
      archivedHref="/platform/automation/logs"
      items={items}
    />
  );
}
