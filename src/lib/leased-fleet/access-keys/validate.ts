import type { LeasedFleetAccessKeyRecord } from "./types";

export async function validateLeasedFleetAccessKey(key: string): Promise<LeasedFleetAccessKeyRecord | null> {
  // TODO: replace mock with DB lookup scoped to parent tenant + leased fleet
  if (!key || !key.startsWith("LF-")) return null;
  return {
    key,
    parentTenantSlug: "demo",
    leasedFleetSlug: "fleet-a",
    tier: "leased-fleet",
    active: true,
    issuedByTenantUserId: "tenant-admin-1",
    permissionsProfile: "default",
    customFeatures: ["basic_dispatch","fuel_tracking","settlement_visibility"],
    subsidizesParentTenant: true,
    createdAt: new Date().toISOString(),
  };
}
