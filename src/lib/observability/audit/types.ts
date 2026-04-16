export type AuditRecord = {
  id: string
  entity: string
  action: string
  userId?: string
  timestamp: string
}
