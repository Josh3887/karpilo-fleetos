import AppShell from "@/components/layout/AppShell";

export default function CarrierTenantLayout({ children, params }: { children: React.ReactNode; params: { tenantSlug: string } }) {
  return <AppShell tenantSlug={params.tenantSlug} mode="tenant">{children}</AppShell>;
}
