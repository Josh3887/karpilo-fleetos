"use client";

import { usePathname, useSearchParams } from "next/navigation";
import AppShell from "@/components/layout/AppShell";
import CarrierCommandRail from "@/components/layout/rails/CarrierCommandRail";
import { carrierEstablishment } from "@/config/carrier/establishment";

export default function CarrierLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const activeCarrierModule = searchParams.get("module") || "regulatory";
  const activeCarrierCommand = searchParams.get("command") || "entity";
  const activeCarrierSection =
    carrierEstablishment.find((section) => section.key === activeCarrierModule) ??
    carrierEstablishment[0];

  return (
    <AppShell
      mode="carrier"
      sidebarSlot={
        <CarrierCommandRail
          pathname={pathname}
          activeCarrierCommand={activeCarrierCommand}
          activeCarrierSectionKey={activeCarrierSection.key}
        />
      }
    >
      {children}
    </AppShell>
  );
}