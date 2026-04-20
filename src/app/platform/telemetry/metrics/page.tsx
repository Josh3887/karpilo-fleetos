import { createClient } from "@supabase/supabase-js";
import TelemetryHistoryPanel from "@/components/telemetry/TelemetryHistoryPanel";

export const dynamic = "force-dynamic";
export const implementation = "active";

async function getMetrics() {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const { data, error } = await supabase
    .from("build_telemetry")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(25);

  if (error) {
    throw new Error(error.message);
  }

  return data ?? [];
}

export default async function MetricsPage() {
  const metrics = await getMetrics();

  const items = metrics.map((m: any) => ({
    id: m.id,
    title: m.version_label ?? "Telemetry Snapshot",
    description: `Session ${m.session_id ?? "—"}`,
    created_at: m.created_at,
    status:
      m.build_passed && m.lint_passed && m.typecheck_passed
        ? "healthy"
        : "issues",
    notes: null,
    metrics: [
      { label: "Files Changed", value: m.files_changed ?? 0 },
      { label: "Insertions", value: m.insertions ?? 0 },
      { label: "Deletions", value: m.deletions ?? 0 },
      { label: "Net Lines", value: m.net_lines_changed ?? 0 },
      { label: "Branch", value: m.git_branch ?? "—" },
      { label: "SHA Start", value: m.git_sha_start ?? "—" },
      { label: "SHA End", value: m.git_sha_end ?? "—" },
      { label: "Build", value: m.build_passed ? "PASS" : "FAIL" },
      { label: "Lint", value: m.lint_passed ? "PASS" : "FAIL" },
      {
        label: "Typecheck",
        value: m.typecheck_passed ? "PASS" : "FAIL",
      },
      {
        label: "Runtime Verified",
        value: m.runtime_verified ? "YES" : "NO",
      },
      { label: "Commit Delta", value: m.commit_count_delta ?? 0 },
      { label: "Version", value: m.version_label ?? "—" },
    ],
  }));

  return (
    <TelemetryHistoryPanel
      heading="Telemetry Metrics"
      subheading="Live build telemetry snapshots and system performance signals."
      latestLabel="Latest Metric"
      recentLabel="Metrics Log"
      archivedCount={0}
      archivedHref="/platform/automation/logs"
      items={items}
    />
  );
}
