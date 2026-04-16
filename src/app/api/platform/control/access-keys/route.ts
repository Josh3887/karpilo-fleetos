import { NextResponse } from "next/server";
import { createAccessKeyRecord } from "@/lib/security/access-keys/createRecord";
import { saveAccessKey, readAccessKeys } from "@/lib/security/access-keys/store";

export async function GET() {
  return NextResponse.json(readAccessKeys());
}

export async function POST(req: Request) {
  const { tenantSlug, tier, scope = "carrier", leasedFleetSlug } = await req.json();
  const record = createAccessKeyRecord(tenantSlug, tier, scope, leasedFleetSlug);
  saveAccessKey(record);
  return NextResponse.json(record);
}
