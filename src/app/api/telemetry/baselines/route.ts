import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import fs from "fs";
import path from "path";
import { BUILD_VERSION } from "@/config/version.generated";

function createTelemetryAdminClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !serviceRoleKey) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createClient(url, serviceRoleKey, {
    db: { schema: "telemetry" },
    auth: { autoRefreshToken: false, persistSession: false },
  });
}

function scanDirectory(dir: string) {
  let files = 0;
  let folders = 0;
  let routes = 0;

  const walk = (current: string) => {
    if (current.includes("/api")) return;
    const items = fs.readdirSync(current);
    for (const item of items) {
      if (item.startsWith(".")) continue;
      if (item === "node_modules") continue;
      const fullPath = path.join(current, item);
      const stat = fs.statSync(fullPath);
      if (stat.isDirectory()) {
        folders++;
        walk(fullPath);
      } else {
        files++;
        if (item === "page.tsx") routes++;
      }
    }
  };

  walk(dir);
  return { files, folders, routes };
}

export async function GET() {
  try {
    const supabase = createTelemetryAdminClient();

    const { data: session } = await supabase
      .from("build_sessions")
      .insert([{ title: "Baseline Session", work_type: "system", domain: "platform", status: "completed" }])
      .select()
      .single();
    const { data, error } = await supabase
      .from("project_baselines")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(25);

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message, details: error },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const supabase = createTelemetryAdminClient();

    const { data: session } = await supabase
      .from("build_sessions")
      .insert([{ title: "Baseline Session", work_type: "system", domain: "platform", status: "completed" }])
      .select()
      .single();

    const platformRoot = path.join(process.cwd(), "src/app/platform");
    const componentsRoot = path.join(process.cwd(), "src/components");
    const componentsScan = scanDirectory(componentsRoot);
    const scan = scanDirectory(platformRoot);

    const { data, error } = await supabase
      .from("project_baselines")
      .insert([
        {
          name: body.name ?? "System Baseline",
          description: body.description ?? null,
          git_branch: BUILD_VERSION.gitBranch ?? "main",
          git_commit: BUILD_VERSION.gitCommit ?? null,
          version_label: BUILD_VERSION.label ?? "dev",
          total_commits: body.total_commits ?? null,
          total_files: scan.files,
          total_folders: scan.folders,
          total_routes: scan.routes,
          total_components: componentsScan.files,
          platform_tree: "src/app/platform",
          analytics_tree: "src/analytics",
          notes: body.notes ?? "Auto-generated baseline",
          session_id: session?.id ?? null,
        },
      ])
      .select();

    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message, details: error },
        { status: 500 },
      );
    }

    return NextResponse.json({ ok: true, data });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return NextResponse.json({ ok: false, error: message }, { status: 500 });
  }
}
