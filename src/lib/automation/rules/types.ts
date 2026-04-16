export type AutomationRule = {
  id: string
  name: string
  trigger: string
  conditions: Record<string, any>
  actions: string[]
  active: boolean
}
