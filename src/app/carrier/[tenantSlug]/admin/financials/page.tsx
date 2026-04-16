"use client";

import FeatureGuard from "@/components/security/FeatureGuard";
import AccessOverlay from "@/components/security/AccessOverlay";
import { useAccessGuard } from "@/lib/security/useAccessGuard";

export default function Page() {
  const tier = typeof window !== "undefined" ? localStorage.getItem("tier") || "tier-1" : "tier-1";
  const guard = useAccessGuard("financials", "view_financials");

  if (!guard.allowed) {
    return <AccessOverlay reason={guard.reason || "access_denied"} />;
  }

  return (
    <FeatureGuard tier={tier} feature="financials_full">
      <div>Financials</div>
    </FeatureGuard>
  );
}
