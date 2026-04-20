export const dynamic = "force-dynamic";
export const implementation = "active";

import { createClient } from "@supabase/supabase-js";
import CreateBaselineButton from "@/components/telemetry/CreateBaselineButton";
import TelemetryHistoryPanel from "@/components/telemetry/TelemetryHistoryPanel";
import { listProjectBaselines } from "@/lib/telemetry/projectBaselines";

async function getSessionMap(sessionIds: string[]) {
  if (sessionIds.length === 0) return {};

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
    { db: { schema: "telemetry" } },
  );

  const { data } = await supabase
    .from("build_sessions")
    .select("id, title, status")
    .in("id", sessionIds);

  return Object.fromEntries(
    (data ?? []).map((s) => [s.id, `${s.title} • ${s.status}`]),
  );
}

export default async function TelemetryBaselinesPage() {
  const baselines = await listProjectBaselines();

  const sessionIds = baselines
    .map((b) => b.session_id)
    .filter((id): id is string => Boolean(id));

  const sessionMap = await getSessionMap(sessionIds);

  const now = Date.now();
  const cutoff = 1000 * 60 * 60 * 24 * 2;

  const recent = baselines.filter((b) => {
    const created = new Date(b.created_at).getTime();
    return now - created <= cutoff;
  });

  const archivedCount = baselines.length - recent.length;

  const items = recent.map((b) => ({
    id: b.id,
    title: b.name,
    description: b.description ?? null,
    created_at: b.created_at,
    notes: b.notes ?? null,
    metrics: [
      { label: "Version", value: b.version_label },
      { label: "Branch", value: b.git_branch },
      { label: "Commit", value: b.git_commit },
      {
        label: "Session",
        value: b.session_id ? (sessionMap[b.session_id] ?? b.session_id) : "—",
      },
      { label: "Total Files", value: b.total_files },
      { label: "Total Folders", value: b.total_folders },
      { label: "Total Routes", value: b.total_routes },
      { label: "Total Components", value: b.total_components },
    ],
  }));

  return (
    <TelemetryHistoryPanel
      heading="Telemetry Baselines"
      subheading="Current baseline and recent 48-hour history. Older records are indexed in automation logs."
      latestLabel="Current Baseline"
      recentLabel="Recent Baseline Log"
      archivedCount={archivedCount}
      archivedHref="/platform/automation/logs"
      items={items}
      actionSlot={<CreateBaselineButton />}
    />
  );
}
