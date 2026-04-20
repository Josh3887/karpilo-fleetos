"use client";

import { useMemo, useState } from "react";

type TelemetryHistoryMetric = {
  label: string;
  value: string | number | null | undefined;
};

type TelemetryHistoryItem = {
  id: string;
  title: string;
  description?: string | null;
  created_at: string;
  status?: string | null;
  notes?: string | null;
  metrics?: TelemetryHistoryMetric[];
};

type TelemetryHistoryPanelProps = {
  actionSlot?: React.ReactNode;
  heading: string;
  subheading?: string;
  latestLabel?: string;
  recentLabel?: string;
  archivedCount?: number;
  archivedHref?: string;
  items: TelemetryHistoryItem[];
};

function formatDate(value: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  return date.toLocaleString();
}

function matchesDate(
  value: string,
  query: string,
  mode: "day" | "month" | "year",
) {
  if (!query.trim()) return true;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return false;

  const normalized = query.trim().toLowerCase();

  const byDay = date.toLocaleDateString();
  const byMonth = date.toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
  });
  const byYear = String(date.getFullYear());

  if (mode === "day") return byDay.toLowerCase().includes(normalized);
  if (mode === "month") return byMonth.toLowerCase().includes(normalized);
  return byYear.toLowerCase().includes(normalized);
}

function matchesText(item: TelemetryHistoryItem, query: string) {
  if (!query.trim()) return true;

  const haystack = [
    item.title,
    item.description,
    item.status,
    item.notes,
    ...(item.metrics?.map((m) => `${m.label} ${m.value ?? ""}`) ?? []),
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return haystack.includes(query.trim().toLowerCase());
}

export default function TelemetryHistoryPanel({
  heading,
  actionSlot,
  subheading,
  latestLabel = "Latest",
  recentLabel = "Recent Log",
  archivedCount = 0,
  archivedHref = "/platform/automation/logs",
  items,
}: TelemetryHistoryPanelProps) {
  const [dateMode, setDateMode] = useState<"day" | "month" | "year">("day");
  const [dateQuery, setDateQuery] = useState("");
  const [textQuery, setTextQuery] = useState("");
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const latestItem = items[0] ?? null;
  const recentItems = items.slice(1);

  const filteredRecent = useMemo(() => {
    return recentItems.filter(
      (item) =>
        matchesDate(item.created_at, dateQuery, dateMode) &&
        matchesText(item, textQuery),
    );
  }, [recentItems, dateMode, dateQuery, textQuery]);

  const completedCount = items.filter((i) => i.status === "completed").length;
  const inProgressCount = items.filter(
    (i) => i.status === "in_progress",
  ).length;
  const blockedCount = items.filter((i) => i.status === "blocked").length;

  const toggleOpen = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <main style={{ padding: 24, display: "grid", gap: 20 }}>
      <div>
        <h1 style={{ margin: 0 }}>{heading}</h1>
        {subheading ? <p style={{ color: "#a8b3c7" }}>{subheading}</p> : null}
      </div>

      {actionSlot ? <div>{actionSlot}</div> : null}


      <section
        style={{
          border: "1px solid rgba(77,184,255,0.2)",
          borderRadius: 16,
          padding: 16,
          background: "rgba(18,29,54,0.7)",
          display: "grid",
          gap: 10,
        }}
      >
        <h3 style={{ marginTop: 0, marginBottom: 0 }}>{latestLabel}</h3>

        {latestItem ? (
          <>
            <div style={{ fontSize: 16, fontWeight: 700, color: "#f5f7fb" }}>
              {latestItem.title}
            </div>
            <div style={{ fontSize: 13, color: "#a8b3c7" }}>
              {latestItem.description ?? "—"}
            </div>
            <div style={{ fontSize: 12, color: "#d7e3ff" }}>
              Created: {formatDate(latestItem.created_at)}
            </div>
            {latestItem.status ? (
              <div style={{ fontSize: 12, color: "#7ef9ff" }}>
                {latestItem.status}
              </div>
            ) : null}
            {latestItem.metrics?.map((metric) => (
              <div
                key={`${latestItem.id}-${metric.label}`}
                style={{ fontSize: 12, color: "#d7e3ff" }}
              >
                {metric.label}: {metric.value ?? "—"}
              </div>
            ))}
            {latestItem.notes ? (
              <div style={{ fontSize: 12, color: "#d7e3ff" }}>
                Notes: {latestItem.notes}
              </div>
            ) : null}
          </>
        ) : (
          <div style={{ fontSize: 14, color: "#d7e3ff" }}>
            No records found.
          </div>
        )}
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
          gap: 12,
        }}
      >
        <div
          style={{
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 14,
            background: "rgba(18,29,54,0.55)",
          }}
        >
          <div style={styles.statLabel}>Total Visible</div>
          <div style={styles.statValue}>{items.length}</div>
        </div>

        <div
          style={{
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 14,
            background: "rgba(18,29,54,0.55)",
          }}
        >
          <div style={styles.statLabel}>Completed</div>
          <div style={styles.statValue}>{completedCount}</div>
        </div>

        <div
          style={{
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 14,
            background: "rgba(18,29,54,0.55)",
          }}
        >
          <div style={styles.statLabel}>In Progress</div>
          <div style={styles.statValue}>{inProgressCount}</div>
        </div>

        <div
          style={{
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 14,
            background: "rgba(18,29,54,0.55)",
          }}
        >
          <div style={styles.statLabel}>Blocked</div>
          <div style={styles.statValue}>{blockedCount}</div>
        </div>

        <a
          href={archivedHref}
          style={{
            textDecoration: "none",
            color: "#f5f7fb",
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 14,
            padding: 14,
            background: "rgba(18,29,54,0.55)",
            display: "grid",
            gap: 6,
          }}
        >
          <div style={styles.statLabel}>Archived to Logs</div>
          <div style={styles.statValue}>{archivedCount}</div>
        </a>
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
        <h3 style={{ marginTop: 0, marginBottom: 0 }}>{recentLabel}</h3>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))",
            gap: 12,
          }}
        >
          <div style={{ display: "grid", gap: 6 }}>
            <label style={styles.inputLabel}>Search text</label>
            <input
              value={textQuery}
              onChange={(e) => setTextQuery(e.target.value)}
              placeholder="title, status, notes..."
              style={styles.input}
            />
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={styles.inputLabel}>Date scope</label>
            <select
              value={dateMode}
              onChange={(e) =>
                setDateMode(e.target.value as "day" | "month" | "year")
              }
              style={styles.input}
            >
              <option value="day">Day</option>
              <option value="month">Month</option>
              <option value="year">Year</option>
            </select>
          </div>

          <div style={{ display: "grid", gap: 6 }}>
            <label style={styles.inputLabel}>Search {dateMode}</label>
            <input
              value={dateQuery}
              onChange={(e) => setDateQuery(e.target.value)}
              placeholder={
                dateMode === "day"
                  ? "4/20/2026"
                  : dateMode === "month"
                    ? "April 2026"
                    : "2026"
              }
              style={styles.input}
            />
          </div>
        </div>

        {filteredRecent.length === 0 ? (
          <div style={{ color: "#a8b3c7" }}>No matching recent records.</div>
        ) : (
          filteredRecent.map((item) => (
            <div
              key={item.id}
              style={{
                border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 12,
                padding: 12,
                background: "rgba(7,13,24,0.55)",
                display: "grid",
                gap: 6,
              }}
            >
              <button
                type="button"
                onClick={() => toggleOpen(item.id)}
                style={{
                  appearance: "none",
                  background: "transparent",
                  border: "none",
                  color: "#f5f7fb",
                  padding: 0,
                  margin: 0,
                  textAlign: "left",
                  cursor: "pointer",
                  display: "grid",
                  gap: 6,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    gap: 12,
                  }}
                >
                  <div style={{ fontWeight: 700 }}>{item.title}</div>
                  <div
                    style={{
                      fontSize: 11,
                      color:
                        item.status === "completed"
                          ? "#7ef9ff"
                          : item.status === "blocked"
                            ? "#ff6b6b"
                            : "#ffcc66",
                    }}
                  >
                    {item.status ?? (openIds[item.id] ? "collapse" : "expand")}
                  </div>
                </div>

                <div style={{ fontSize: 13, color: "#a8b3c7" }}>
                  {item.description ?? "—"}
                </div>

                <div style={{ fontSize: 12, color: "#d7e3ff" }}>
                  Created: {formatDate(item.created_at)}
                </div>
              </button>

              {openIds[item.id] ? (
                <div
                  style={{
                    display: "grid",
                    gap: 6,
                    paddingTop: 6,
                    borderTop: "1px solid rgba(255,255,255,0.08)",
                  }}
                >
                  {item.metrics?.map((metric) => (
                    <div key={`${item.id}-${metric.label}`}>
                      <strong>{metric.label}:</strong> {metric.value ?? "—"}
                    </div>
                  ))}
                  {item.notes ? (
                    <div>
                      <strong>Notes:</strong> {item.notes}
                    </div>
                  ) : null}
                </div>
              ) : null}
            </div>
          ))
        )}
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  statLabel: {
    fontSize: 11,
    textTransform: "uppercase",
    letterSpacing: 1.2,
    color: "#7ef9ff",
    fontWeight: 800,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 800,
  },
  inputLabel: {
    fontSize: 12,
    color: "#a8b3c7",
  },
  input: {
    padding: "10px 12px",
    borderRadius: 10,
    border: "1px solid rgba(255,255,255,0.12)",
    background: "rgba(7,13,24,0.85)",
    color: "#f5f7fb",
  },
};
