import type { AccessKeyRecord, AccessKeyScope } from "./types";
import { generateAccessKey } from "./generate";

export function createAccessKeyRecord(tenantSlug: string, tier: AccessKeyRecord["tier"], scope: AccessKeyScope = "carrier", leasedFleetSlug?: string): AccessKeyRecord {
  const destination = scope === "leased_fleet" ? `/carrier/${tenantSlug}/leased-fleet/${leasedFleetSlug || "demo-fleet"}` : scope === "demo" ? "/demo/tier-1" : scope === "platform" ? "/platform" : `/carrier/${tenantSlug}/admin`;

  return {
    key: generateAccessKey(),
    tenantSlug,
    tier,
    active: true,
    createdAt: new Date().toISOString(),
    scope,
    destination,
    leasedFleetSlug: scope === "leased_fleet" ? leasedFleetSlug || "demo-fleet" : undefined,
    customFeatures: [],
    revokedAt: null,
    expiresAt: null,
  };
}
