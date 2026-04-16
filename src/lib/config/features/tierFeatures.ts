export const TierFeatures: Record<string, string[]> = {
  "tier-1": ["basic_dispatch", "basic_financials"],
  "tier-2": ["basic_dispatch", "basic_financials", "fuel_tracking", "document_uploads"],
  "tier-3": ["dispatch_advanced", "financials_full", "fuel_tracking", "media_intel"],
  "tier-4": ["dispatch_advanced", "financials_full", "media_intel", "automation", "integrations"],
  "tier-5": ["all"],
  "leased-fleet": ["basic_dispatch", "fuel_tracking", "document_uploads", "driver_management_limited", "equipment_management_limited", "service_requests", "settlement_visibility", "trip_tracking", "media_intel_limited", "communication_tools", "mobile_driver_access"],
  "custom": []
};
