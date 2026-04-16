import { getTenantRecord } from "@/lib/platform/tenant/record";
import { findAccessKey } from "./store";
import type { AccessKeyRecord } from "./types";

export async function validateAccessKey(key: string): Promise<AccessKeyRecord | null> {
  if (!key || key.length < 10) return null;

  const record = findAccessKey(key);
  if (!record) return null;
  if (!record.active) return null;
  if (record.revokedAt) return null;
  if (record.expiresAt && new Date(record.expiresAt).getTime() < Date.now()) return null;

  const tenant = getTenantRecord(record.tenantSlug);
  if (tenant.status !== "active") return null;
  if (!tenant.allowedAccessScopes.includes(record.scope)) return null;
  if (record.scope === "leased_fleet" && !tenant.leasedFleetEnabled) return null;

  const destination = record.scope === "leased_fleet" ? `/carrier/${tenant.slug}/leased-fleet/${record.leasedFleetSlug || "demo-fleet"}` : record.scope === "demo" ? "/demo/tier-1" : record.scope === "platform" ? "/platform" : `/carrier/${tenant.slug}/admin`;

  if (!tenant.allowedModules.length) return null;

  return { ...record, destination, customFeatures: record.customFeatures?.length ? record.customFeatures : tenant.featureFlags };
}
