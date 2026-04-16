import AppShell from "@/components/layout/AppShell";

export default function CarrierAdminLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { tenantSlug: string };
}) {
  return (
    <AppShell tenantSlug={params.tenantSlug} mode="tenant">
      {children}
    </AppShell>
  );
}
