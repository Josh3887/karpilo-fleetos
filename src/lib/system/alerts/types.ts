export type SystemAlert = {
  id: string
  type: string
  severity: "low" | "medium" | "high" | "critical"
  message: string
  createdAt: string
  resolved?: boolean
}
