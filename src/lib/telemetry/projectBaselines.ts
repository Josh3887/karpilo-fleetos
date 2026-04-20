import { unstable_noStore as noStore } from "next/cache";
import { createAdminSupabaseClient } from "@/lib/supabase/admin";
import type { ProjectBaseline } from "@/types/telemetry/project-baseline";

export async function listProjectBaselines(
  limit = 25,
): Promise<ProjectBaseline[]> {
  noStore();

  const supabase = createAdminSupabaseClient("telemetry");

  const { data, error } = await supabase
    .from("project_baselines")
    .select("*")
    .order("created_at", { ascending: false })
    .limit(limit);

  if (error) {
    throw new Error(`Failed to load project baselines: ${error.message}`);
  }

  return (data ?? []) as ProjectBaseline[];
}
