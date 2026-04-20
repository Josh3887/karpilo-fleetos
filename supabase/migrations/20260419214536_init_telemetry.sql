create schema if not exists telemetry;

create table if not exists telemetry.project_baselines (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  description text,

  git_branch text,
  git_commit text,
  version_label text,

  total_commits integer,
  total_files integer,
  total_folders integer,
  total_routes integer,
  total_components integer,

  platform_tree text,
  analytics_tree text,

  notes text
);

create table if not exists telemetry.build_sessions (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  started_at timestamptz,
  ended_at timestamptz,
  duration_minutes integer,

  title text not null,
  description text,

  work_type text not null,
  domain text not null,
  subsystem text,

  status text not null default 'planned',
  intent text,
  result text,
  blocker text,
  notes text,

  constraint build_sessions_status_check
    check (status in ('planned', 'in_progress', 'completed', 'blocked', 'reworked', 'abandoned'))
);

create table if not exists telemetry.build_artifact_metrics (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id uuid not null references telemetry.build_sessions(id) on delete cascade,

  files_created integer not null default 0,
  files_modified integer not null default 0,
  files_deleted integer not null default 0,

  routes_added integer not null default 0,
  routes_modified integer not null default 0,

  components_added integer not null default 0,
  components_modified integer not null default 0,

  configs_added integer not null default 0,
  configs_modified integer not null default 0,

  types_added integer not null default 0,
  api_endpoints_added integer not null default 0,
  database_objects_added integer not null default 0,
  docs_added integer not null default 0,
  tests_added integer not null default 0
);

create table if not exists telemetry.build_telemetry (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  session_id uuid not null references telemetry.build_sessions(id) on delete cascade,

  git_branch text,
  git_sha_start text,
  git_sha_end text,

  commit_count_delta integer not null default 0,
  files_changed integer not null default 0,
  insertions integer not null default 0,
  deletions integer not null default 0,
  net_lines_changed integer not null default 0,

  build_passed boolean,
  lint_passed boolean,
  typecheck_passed boolean,
  runtime_verified boolean,

  version_label text
);

create table if not exists telemetry.build_milestones (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),

  title text not null,
  description text,
  domain text,
  impact_score integer,

  git_commit text,
  version_label text
);

create index if not exists idx_build_sessions_domain
  on telemetry.build_sessions(domain);

create index if not exists idx_build_sessions_status
  on telemetry.build_sessions(status);

create index if not exists idx_build_artifact_metrics_session_id
  on telemetry.build_artifact_metrics(session_id);

create index if not exists idx_build_telemetry_session_id
  on telemetry.build_telemetry(session_id);