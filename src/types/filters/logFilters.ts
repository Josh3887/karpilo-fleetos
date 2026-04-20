export type DateFilterScope = "day" | "month" | "year" | "range";

export type LogFilterParams = {
  q?: string;
  source?: "all" | "baseline" | "session" | "metric" | "milestone";
  scope?: DateFilterScope;
  date?: string;
  month?: string;
  year?: string;
  start?: string;
  end?: string;
};
