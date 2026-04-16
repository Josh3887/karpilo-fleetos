import DevPlaceholder from "@/components/ui/DevPlaceholder";
import LeasedFleetGuard from "@/components/security/LeasedFleetGuard";

export default function Page() {
  return (
    <LeasedFleetGuard feature="document_uploads">
      <DevPlaceholder title="Leased Fleet Documents" path="/carrier/[tenantSlug]/leased-fleet/[leasedFleetSlug]/documents" />
    </LeasedFleetGuard>
  );
}
