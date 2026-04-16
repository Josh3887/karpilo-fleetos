import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="driver_management_limited">
      <DevPlaceholder title="Leased Fleet Drivers" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/drivers" />
    </LeasedFleetGuard>
  );
}
