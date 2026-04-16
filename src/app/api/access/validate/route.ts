import { NextResponse } from "next/server";
import { validateAccessKey } from "@/lib/security/access-keys/validate";
import { rateLimit } from "@/lib/security/rate-limit";
import { appendAccessAudit } from "@/lib/security/access-audit";
import { getTenantRecord } from "@/lib/platform/tenant/record";

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown";
  const { key } = await req.json();

  if (!rateLimit(ip)) {
    appendAccessAudit({ at: new Date().toISOString(), ip, key: key ? key.slice(-4) : "", success: false, reason: "rate_limited" });
    return NextResponse.json({ valid: false, error: "rate_limited" });
  }

  const record = await validateAccessKey(key);

  if (!record) {
    appendAccessAudit({ at: new Date().toISOString(), ip, key: key ? key.slice(-4) : "", success: false, reason: "invalid_key" });
    return NextResponse.json({ valid: false });
  }

  const tenant = getTenantRecord(record.tenantSlug);
  const permissions = record.scope === "leased_fleet" ? tenant.allowedLeasedFleetPermissions : tenant.allowedCarrierPermissions;

  appendAccessAudit({ at: new Date().toISOString(), ip, key: key ? key.slice(-4) : "", success: true, destination: record.destination, scope: record.scope, tenantSlug: record.tenantSlug });

  return NextResponse.json({
    valid: true,
    tenantSlug: record.tenantSlug,
    tier: record.tier,
    scope: record.scope,
    destination: record.destination,
    customFeatures: record.customFeatures,
    allowedModules: tenant.allowedModules,
    carrierPermissions: tenant.allowedCarrierPermissions,
    leasedFleetPermissions: tenant.allowedLeasedFleetPermissions,
    activePermissions: permissions,
  });
}
