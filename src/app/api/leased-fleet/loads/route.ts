/**
 * ⚠️ TEMPORARY ROUTE (STRUCTURE PLACEHOLDER)
 *
 * This endpoint is currently unscoped and does NOT reflect final architecture.
 *
 * FINAL TARGET STRUCTURE (DO NOT IMPLEMENT YET):
 * /api/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/loads
 *
 * Reason:
 * - Leased fleet operates under tenant authority
 * - Requires tenant + leasedFleet scoping
 * - Must inherit admin permissions and restrictions
 *
 * Status:
 * - Safe to use as stub
 * - DO NOT build dependencies against this path long-term
 * - Rehome when leased fleet API layer is implemented
 */

import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ data: "leased-fleet loads endpoint stub" });
}
