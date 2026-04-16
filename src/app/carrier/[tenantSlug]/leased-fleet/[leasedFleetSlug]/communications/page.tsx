import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="communication_tools">
      <DevPlaceholder title="Leased Fleet Communications" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/communications" />
    </LeasedFleetGuard>
  );
}
