export type SystemLog = {
  id: string
  level: "info" | "warn" | "error"
  message: string
  source: string
  timestamp: string
}
