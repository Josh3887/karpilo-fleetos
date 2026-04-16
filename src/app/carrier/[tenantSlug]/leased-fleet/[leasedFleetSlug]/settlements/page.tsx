import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="settlement_visibility">
      <DevPlaceholder title="Leased Fleet Settlements" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/settlements" />
    </LeasedFleetGuard>
  );
}
