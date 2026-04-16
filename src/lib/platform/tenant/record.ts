import type { TenantRecord } from "./types";

export function getTenantRecord(slug: string): TenantRecord {
  return {
    slug,
    name: "Demo Carrier",
    status: "active",
    tier: "tier-1",
    modules: ["operations", "drivers", "equipment", "financials"],
    featureFlags: ["media_intel", "fuel_tracking"],
    allowedAccessScopes: ["carrier", "demo", "platform"],
    leasedFleetEnabled: false,
    leasedFleetInheritanceMode: "restricted",
    allowedModules: ["operations", "drivers", "equipment", "financials"],
    allowedCarrierPermissions: ["carrier_admin", "manage_drivers", "manage_equipment", "view_financials"],
    allowedLeasedFleetPermissions: ["view_assigned_loads", "view_assigned_settlements"],
  };
}
