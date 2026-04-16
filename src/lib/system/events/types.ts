export type SystemEvent = {
  id: string
  type: string
  tenantId: string
  source: string
  payload: Record<string, any>
  severity?: "low" | "medium" | "high" | "critical"
  timestamp: string
}
