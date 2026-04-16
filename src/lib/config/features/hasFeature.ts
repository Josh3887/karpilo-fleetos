import { TierFeatures } from "./tierFeatures";

export function hasFeature(tier: string, feature: string, customFeatures: string[] = []) {
  if (tier === "custom") {
    return customFeatures.includes(feature);
  }

  const features = TierFeatures[tier as keyof typeof TierFeatures] || [];

  if (features.includes("all")) return true;

  return features.includes(feature);
}
