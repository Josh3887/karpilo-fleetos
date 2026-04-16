export const runtime = "nodejs";

import { NextResponse } from "next/server";
import { createServiceRequest } from "@/engines/operations/service-request";
import { getServiceRequests } from "@/lib/temp/service-request-store";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const result = await createServiceRequest(body);

    return NextResponse.json(result, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("SERVICE REQUEST POST ERROR:", error);

    return NextResponse.json(
      { error: "Failed to create service request" },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const data = getServiceRequests();
    console.log("SERVICE REQUEST GET DATA:", data);

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    console.error("SERVICE REQUEST GET ERROR:", error);

    return NextResponse.json(
      { error: "Failed to fetch service requests" },
      { status: 500 }
    );
  }
}