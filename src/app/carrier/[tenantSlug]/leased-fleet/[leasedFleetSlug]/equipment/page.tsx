import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="equipment_management_limited">
      <DevPlaceholder title="Leased Fleet Equipment" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/equipment" />
    </LeasedFleetGuard>
  );
}
