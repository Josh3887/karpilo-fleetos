import type { LeasedFleetAccessKeyRecord } from "./types";
import { generateSecondaryAccessKey } from "./generate";

export function createLeasedFleetAccessKeyRecord(params: {
  parentTenantSlug: string;
  leasedFleetSlug: string;
  issuedByTenantUserId: string;
  permissionsProfile?: string;
  customFeatures?: string[];
  expiresAt?: string;
}) : LeasedFleetAccessKeyRecord {
  return {
    key: generateSecondaryAccessKey(),
    parentTenantSlug: params.parentTenantSlug,
    leasedFleetSlug: params.leasedFleetSlug,
    tier: "leased-fleet",
    active: true,
    issuedByTenantUserId: params.issuedByTenantUserId,
    permissionsProfile: params.permissionsProfile,
    customFeatures: params.customFeatures || [],
    subsidizesParentTenant: true,
    expiresAt: params.expiresAt,
    createdAt: new Date().toISOString(),
  };
}
