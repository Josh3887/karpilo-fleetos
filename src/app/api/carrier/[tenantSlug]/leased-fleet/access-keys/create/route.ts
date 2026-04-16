import { NextResponse } from "next/server";
import { createLeasedFleetAccessKeyRecord } from "@/lib/leased-fleet/access-keys/createRecord";

export async function POST(req: Request, { params }: { params: { tenantSlug: string } }) {
  const body = await req.json();
  const record = createLeasedFleetAccessKeyRecord({
    parentTenantSlug: params.tenantSlug,
    leasedFleetSlug: body.leasedFleetSlug,
    issuedByTenantUserId: body.issuedByTenantUserId || "tenant-admin-1",
    permissionsProfile: body.permissionsProfile,
    customFeatures: body.customFeatures,
    expiresAt: body.expiresAt,
  });

  // TODO: persist to DB

  return NextResponse.json(record);
}
