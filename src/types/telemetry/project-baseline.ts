export type ProjectBaseline = {
  session_id?: string | null;
  id: string;
  created_at: string;
  name: string;
  description: string | null;
  git_branch: string | null;
  git_commit: string | null;
  version_label: string | null;
  total_commits: number | null;
  total_files: number | null;
  total_folders: number | null;
  total_routes: number | null;
  total_components: number | null;
  platform_tree: string | null;
  analytics_tree: string | null;
  notes: string | null;
};
