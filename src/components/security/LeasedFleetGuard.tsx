"use client";

import FeatureGuard from "@/components/security/FeatureGuard";

export default function LeasedFleetGuard({
  feature,
  children,
}: {
  feature: string;
  children: React.ReactNode;
}) {
  const tier = typeof window !== "undefined" ? localStorage.getItem("tier") || "leased-fleet" : "leased-fleet";
  return <FeatureGuard tier={tier} feature={feature}>{children}</FeatureGuard>;
}
