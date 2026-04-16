import { NextResponse } from "next/server";

export async function POST(req: Request, { params }: { params: { tenantSlug: string } }) {
  const { key } = await req.json();
  // TODO: revoke in DB where parentTenantSlug = params.tenantSlug and key matches
  return NextResponse.json({ revoked: true, key, parentTenantSlug: params.tenantSlug });
}
