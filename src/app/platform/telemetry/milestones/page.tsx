import TelemetryHistoryPanel from "@/components/telemetry/TelemetryHistoryPanel";
import { createServerSupabaseClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

type MilestoneRecord = {
  id: string;
  title: string | null;
  description: string | null;
  domain: string | null;
  impact_score: number | null;
  git_commit: string | null;
  version_label: string | null;
  created_at: string | null;
};

function formatImpactScore(value: number | null) {
  if (value === null || value === undefined) return "—";
  return String(value);
}

function formatCommit(value: string | null) {
  if (!value) return "—";
  return value.length > 12 ? value.slice(0, 12) : value;
}

export default async function PlatformTelemetryMilestonesPage() {
  let milestones: MilestoneRecord[] = [];
  let warning: string | null = null;

  const hasSupabaseEnv =
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_URL) &&
    Boolean(process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY);

  if (hasSupabaseEnv) {
    try {
      const supabase = createServerSupabaseClient("public");

      const { data, error } = await supabase
        .from("build_milestones")
        .select(`
          id,
          title,
          description,
          domain,
          impact_score,
          git_commit,
          version_label,
          created_at
        `)
        .order("created_at", { ascending: false });

      if (error) {
        warning = error.message;
      } else if (Array.isArray(data)) {
        milestones = data;
      }
    } catch (error) {
      warning = error instanceof Error ? error.message : "Unable to load milestone telemetry.";
    }
  } else {
    warning = "Supabase environment variables are not available.";
  }

  const items = milestones
    .filter((milestone) => milestone.created_at)
    .map((milestone) => ({
      id: milestone.id,
      title: milestone.title || "Untitled milestone",
      description: milestone.description || "No milestone description recorded.",
      created_at: milestone.created_at as string,
      status: milestone.domain || null,
      notes: warning ? `Telemetry warning: ${warning}` : null,
      metrics: [
        { label: "Domain", value: milestone.domain || "—" },
        { label: "Impact Score", value: formatImpactScore(milestone.impact_score) },
        { label: "Git Commit", value: formatCommit(milestone.git_commit) },
        { label: "Version Label", value: milestone.version_label || "—" },
      ],
    }));

  return (
    <TelemetryHistoryPanel
      heading="Milestone History"
      subheading="Tracked milestone events rendered through the reusable telemetry history pattern."
      latestLabel="Latest Milestone"
      recentLabel="Recent Milestones"
      archivedHref="/platform/automation/logs"
      items={items}
    />
  );
}
