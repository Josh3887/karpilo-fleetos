export type IntegrationEvent = {
  id: string
  provider: string
  type: string
  payload: Record<string, any>
  receivedAt: string
}
