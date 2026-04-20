"use client";

import CommandRail from "@/components/navigation/command/CommandRail";
import { carrierEstablishment } from "@/config/carrier/establishment";

type CarrierCommandRailProps = {
  pathname: string;
  activeCarrierCommand: string;
  activeCarrierSectionKey: string;
};

export default function CarrierCommandRail({
  pathname,
  activeCarrierCommand,
  activeCarrierSectionKey,
}: CarrierCommandRailProps) {
  if (pathname !== "/carrier") return null;

  return (
    <CommandRail
      sections={carrierEstablishment}
      activeSectionKey={activeCarrierSectionKey}
      activeCommandKey={activeCarrierCommand}
      basePath="/carrier"
      groupLabel="Establishment"
      moduleParam="module"
      commandParam="command"
    />
  );
}
