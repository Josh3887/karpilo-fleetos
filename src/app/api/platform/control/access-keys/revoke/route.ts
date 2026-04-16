import { NextResponse } from "next/server";
import { revokeAccessKey } from "@/lib/security/access-keys/store";

export async function POST(req: Request) {
  const { key } = await req.json();
  if (!key) return NextResponse.json({ success: false });

  const record = revokeAccessKey(key);
  if (!record) return NextResponse.json({ success: false });

  return NextResponse.json({ success: true, record });
}
