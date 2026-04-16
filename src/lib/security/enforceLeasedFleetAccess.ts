import { hasFeature } from "@/lib/config/features/hasFeature";

export function enforceLeasedFleetAccess(params: {
  tenantSlug: string;
  leasedFleetSlug: string;
  tier: string;
  feature: string;
  customFeatures?: string[];
}) {
  const { tier, feature, customFeatures = [] } = params;

  if (!hasFeature(tier, feature, customFeatures)) {
    throw new Error("FORBIDDEN: feature not allowed");
  }
}
