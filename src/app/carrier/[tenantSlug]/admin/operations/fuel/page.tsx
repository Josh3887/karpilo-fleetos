import FeatureGuard from "@/components/security/FeatureGuard";

export default function Page() {
  const tier = typeof window !== "undefined" ? localStorage.getItem("tier") || "tier-1" : "tier-1";

  return (
    <FeatureGuard tier={tier} feature="fuel_tracking">
      <div>Fuel System</div>
    </FeatureGuard>
  );
}
