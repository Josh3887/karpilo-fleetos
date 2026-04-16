"use client";

import { hasFeature } from "@/lib/config/features/hasFeature";

export default function FeatureGuard({
  tier,
  feature,
  children,
}: {
  tier: string;
  feature: string;
  children: React.ReactNode;
}) {

  const customFeatures = typeof window !== "undefined"
    ? JSON.parse(localStorage.getItem("customFeatures") || "[]")
    : [];

  if (!hasFeature(tier, feature, customFeatures)) {
    return <div style={{ padding: 20 }}>Feature not available on your plan.</div>;
  }

  return <>{children}</>;
}
