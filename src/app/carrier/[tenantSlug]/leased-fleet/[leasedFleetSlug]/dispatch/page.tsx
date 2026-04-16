import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="basic_dispatch">
      <DevPlaceholder title="Leased Fleet Dispatch" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/dispatch" />
    </LeasedFleetGuard>
  );
}
