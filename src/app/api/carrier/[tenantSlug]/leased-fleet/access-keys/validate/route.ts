import { NextResponse } from "next/server";
import { validateLeasedFleetAccessKey } from "@/lib/leased-fleet/access-keys/validate";

export async function POST(req: Request, { params }: { params: { tenantSlug: string } }) {
  const { key, leasedFleetSlug } = await req.json();
  const record = await validateLeasedFleetAccessKey(key);

  if (!record || !record.active) {
    return NextResponse.json({ valid: false, reason: "inactive_or_missing" }, { status: 403 });
  }

  if (record.parentTenantSlug !== params.tenantSlug) {
    return NextResponse.json({ valid: false, reason: "tenant_mismatch" }, { status: 403 });
  }

  if (leasedFleetSlug && record.leasedFleetSlug !== leasedFleetSlug) {
    return NextResponse.json({ valid: false, reason: "leased_fleet_mismatch" }, { status: 403 });
  }

  if (record.expiresAt && new Date(record.expiresAt).getTime() < Date.now()) {
    return NextResponse.json({ valid: false, reason: "expired" }, { status: 403 });
  }

  return NextResponse.json({
    valid: true,
    parentTenantSlug: record.parentTenantSlug,
    leasedFleetSlug: record.leasedFleetSlug,
    tier: record.tier,
    permissionsProfile: record.permissionsProfile || "default",
    customFeatures: record.customFeatures || [],
    subsidizesParentTenant: !!record.subsidizesParentTenant,
  });
}
