import { createClient } from "@supabase/supabase-js";
import Link from "next/link";
import ArchiveNowButton from "@/components/automation/ArchiveNowButton";
import type { LogFilterParams } from "@/types/filters/logFilters";

export const implementation = "active";
export const dynamic = "force-dynamic";

type LogSource = "baseline" | "session" | "metric" | "milestone";

type LogItem = {
  id: string;
  source: LogSource;
  title: string;
  description?: string | null;
  created_at: string;
  status?: string | null;
  href: string;
  details: Array<{
    label: string;
    value: string | number | boolean | null | undefined;
  }>;
};

function formatDate(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString();
}

function matchesScope(item: LogItem, params: LogFilterParams) {
  const scope = params.scope ?? "day";

  if (scope === "day") {
    if (!params.date) return true;
    return item.created_at.slice(0, 10) === params.date;
  }

  if (scope === "month") {
    if (!params.month) return true;
    return item.created_at.slice(0, 7) === params.month;
  }

  if (scope === "year") {
    if (!params.year) return true;
    return item.created_at.slice(0, 4) === params.year;
  }

  if (scope === "range") {
    const startOk =
      !params.start || item.created_at.slice(0, 10) >= params.start;
    const endOk = !params.end || item.created_at.slice(0, 10) <= params.end;
    return startOk && endOk;
  }

  return true;
}

function matchesText(item: LogItem, q: string) {
  if (!q.trim()) return true;

  const haystack = [
    item.source,
    item.title,
    item.description,
    item.status,
    ...item.details.map((d) => `${d.label} ${String(d.value ?? "")}`),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(q.trim().toLowerCase());
}

function sortNewest(a: LogItem, b: LogItem) {
  return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
}

export default async function PlatformAutomationLogsPage({
  searchParams,
}: {
  searchParams?: Promise<LogFilterParams>;
}) {
  const params = (await searchParams) ?? {};
  const q = params.q ?? "";
  const source = params.source ?? "all";
  const scope = params.scope ?? "day";

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!,
  );

  const { data, error } = await supabase
    .from("system_logs_archive")
    .select("*")
    .order("archived_at", { ascending: false })
    .limit(300);

  if (error) {
    throw new Error(`Failed to load system logs: ${error.message}`);
  }

  const rawItems: LogItem[] = (data ?? []).map((row: any) => ({
    id: row.id,
    source: row.source_type as LogSource,
    title: row.title,
    description: row.description,
    created_at: row.created_at,
    status: row.status,
    href:
      row.source_type === "baseline"
        ? "/platform/telemetry/baselines"
        : row.source_type === "session"
          ? "/platform/telemetry/sessions"
          : row.source_type === "metric"
            ? "/platform/telemetry/metrics"
            : "/platform/telemetry/milestones",
    details: Object.entries(row.payload ?? {}).map(([key, value]) => ({
      label: key,
      value: value as string | number | boolean | null | undefined,
    })),
  }));

  const allItems = rawItems
    .filter((item) => source === "all" || item.source === source)
    .filter((item) => matchesScope(item, params))
    .filter((item) => matchesText(item, q))
    .sort(sortNewest);

  const sourceCounts = {
    baselines: rawItems.filter((row) => row.source === "baseline").length,
    sessions: rawItems.filter((row) => row.source === "session").length,
    metrics: rawItems.filter((row) => row.source === "metric").length,
    milestones: rawItems.filter((row) => row.source === "milestone").length,
  };

  return (
    <main style={{ padding: 24, display: "grid", gap: 20 }}>
      <div>
        <div>
          <h1 style={{ margin: 0 }}>Automation Logs</h1>
          <p style={{ color: "#a8b3c7", lineHeight: 1.7, maxWidth: 920 }}>
            Central archive for telemetry records older than 48 hours.
          </p>
        </div>
      </div>

      <ArchiveNowButton />

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 12,
        }}
      >
        <div style={cardStyle}>
          <div style={labelStyle}>Archived Baselines</div>
          <div style={valueStyle}>{sourceCounts.baselines}</div>
        </div>
        <div style={cardStyle}>
          <div style={labelStyle}>Archived Sessions</div>
          <div style={valueStyle}>{sourceCounts.sessions}</div>
        </div>
        <div style={cardStyle}>
          <div style={labelStyle}>Archived Metrics</div>
          <div style={valueStyle}>{sourceCounts.metrics}</div>
        </div>
        <div style={cardStyle}>
          <div style={labelStyle}>Archived Milestones</div>
          <div style={valueStyle}>{sourceCounts.milestones}</div>
        </div>
      </section>

      <section
        style={{
          border: "1px solid rgba(255,255,255,0.12)",
          borderRadius: 16,
          padding: 16,
          display: "grid",
          gap: 12,
        }}
      >
        <form
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))",
            gap: 12,
            alignItems: "end",
          }}
        >
          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Source</label>
            <select name="source" defaultValue={source} style={inputStyle}>
              <option value="all">All Telemetry</option>
              <option value="baseline">Baselines</option>
              <option value="session">Sessions</option>
              <option value="metric">Metrics</option>
              <option value="milestone">Milestones</option>
            </select>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Search text</label>
            <input
              name="q"
              defaultValue={q}
              placeholder="search within selected source..."
              style={inputStyle}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Date scope</label>
            <select name="scope" defaultValue={scope} style={inputStyle}>
              <option value="day">Day</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
              <option value="range">Range</option>
            </select>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Day</label>
            <input
              type="date"
              name="date"
              defaultValue={params.date ?? ""}
              style={inputStyle}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Month</label>
            <input
              type="month"
              name="month"
              defaultValue={params.month ?? ""}
              style={inputStyle}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Year</label>
            <input
              type="number"
              name="year"
              defaultValue={params.year ?? ""}
              placeholder="2026"
              style={inputStyle}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Range Start</label>
            <input
              type="date"
              name="start"
              defaultValue={params.start ?? ""}
              style={inputStyle}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={inputLabelStyle}>Range End</label>
            <input
              type="date"
              name="end"
              defaultValue={params.end ?? ""}
              style={inputStyle}
            />
          </div>

          <button
            type="submit"
            style={{
              padding: "10px 14px",
              borderRadius: 10,
              border: "1px solid rgba(77,184,255,0.24)",
              background: "rgba(18,29,54,0.8)",
              color: "#f5f7fb",
              cursor: "pointer",
            }}
          >
            Search Logs
          </button>
        </form>

        {allItems.length === 0 ? (
          <div style={{ color: "#a8b3c7" }}>No archived records found.</div>
        ) : (
          <div style={{ display: "grid", gap: 12 }}>
            {allItems.map((item) => (
              <details
                key={`${item.source}-${item.id}`}
                style={{
                  border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 12,
                  padding: 12,
                  background: "rgba(7,13,24,0.55)",
                }}
              >
                <summary
                  style={{
                    cursor: "pointer",
                    listStyle: "none",
                    display: "grid",
                    gap: 6,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      gap: 12,
                      alignItems: "center",
                    }}
                  >
                    <div style={{ fontWeight: 700 }}>{item.title}</div>
                    <div
                      style={{
                        fontSize: 11,
                        textTransform: "uppercase",
                        letterSpacing: 1.2,
                        color: "#7ef9ff",
                        fontWeight: 800,
                      }}
                    >
                      {item.source}
                    </div>
                  </div>

                  <div style={{ fontSize: 13, color: "#a8b3c7" }}>
                    {item.description ?? "—"}
                  </div>

                  <div style={{ fontSize: 12, color: "#d7e3ff" }}>
                    {formatDate(item.created_at)}
                    {item.status ? ` • ${item.status}` : ""}
                  </div>
                </summary>

                <div
                  style={{
                    marginTop: 10,
                    paddingTop: 10,
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                    display: "grid",
                    gap: 6,
                  }}
                >
                  {item.details.map((detail) => (
                    <div key={`${item.id}-${detail.label}`}>
                      <strong>{detail.label}:</strong>{" "}
                      {String(detail.value ?? "—")}
                    </div>
                  ))}

                  <Link
                    href={item.href}
                    style={{
                      marginTop: 8,
                      color: "#7ef9ff",
                      textDecoration: "none",
                      fontSize: 13,
                    }}
                  >
                    Open source surface
                  </Link>
                </div>
              </details>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

const cardStyle: React.CSSProperties = {
  border: "1px solid rgba(255,255,255,0.12)",
  borderRadius: 14,
  padding: 14,
  background: "rgba(18,29,54,0.55)",
};

const labelStyle: React.CSSProperties = {
  fontSize: 11,
  textTransform: "uppercase",
  letterSpacing: 1.2,
  color: "#7ef9ff",
  fontWeight: 800,
};

const valueStyle: React.CSSProperties = {
  fontSize: 24,
  fontWeight: 800,
};

const inputLabelStyle: React.CSSProperties = {
  fontSize: 12,
  color: "#a8b3c7",
};

const inputStyle: React.CSSProperties = {
  padding: "10px 12px",
  borderRadius: 10,
  border: "1px solid rgba(255,255,255,0.12)",
  background: "rgba(7,13,24,0.85)",
  color: "#f5f7fb",
};
