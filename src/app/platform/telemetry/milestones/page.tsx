import { createClient } from "@supabase/supabase-js";
import TelemetryHistoryPanel from "@/components/telemetry/TelemetryHistoryPanel";

export const dynamic = "force-dynamic";
export const implementation = "active";

async function getMilestones() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const { data, error } = await supabase
    .from("build_milestones")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(25);

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export default async function MilestonesPage() {
  const milestones = await getMilestones();

  const items = milestones.map((m: any) => ({
    id: m.id,
    title: m.title ?? "Milestone",
    description: m.description ?? "—",
    created_at: m.created_at,
    status:
      (m.impact_score ?? 0) >= 80
        ? "high-impact"
        : (m.impact_score ?? 0) >= 40
          ? "medium-impact"
          : "logged",
    notes: null,
    metrics: [
      { label: "Domain", value: m.domain ?? "—" },
      { label: "Impact Score", value: m.impact_score ?? 0 },
      { label: "Commit", value: m.git_commit ?? "—" },
      { label: "Version", value: m.version_label ?? "—" },
    ],
  }));

  return (
    <TelemetryHistoryPanel
      heading="Telemetry Milestones"
      subheading="Major delivery checkpoints, impact markers, and progress proof points."
      latestLabel="Latest Milestone"
      recentLabel="Milestones Log"
      archivedCount={0}
      archivedHref="/platform/automation/logs"
      items={items}
    />
  );
}
