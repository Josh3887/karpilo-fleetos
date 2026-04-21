import { unstable_noStore as noStore } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import type { ProjectBaseline } from "@/types/telemetry/project-baseline";

export async function listProjectBaselines(
  limit = 25,
): Promise<ProjectBaseline[]> {
  noStore();

  const supabase = createServerSupabaseClient("public");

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
