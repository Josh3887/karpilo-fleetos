export const getCarrierNavigation = (tenantSlug?: string) => [
  {
    label: "Command",
    items: [
      { label: "Home", href: "/", feature: "basic_dispatch" },
      { label: "Access Key", href: "/access", feature: "basic_dispatch" },
      { label: "Simulation", href: "/simulation", feature: "basic_dispatch" },
    ],
  },
  {
    label: "Carrier",
    items: [
      {
        label: "Carrier Home",
        href: tenantSlug ? `/carrier/${tenantSlug}` : "/carrier",
        feature: "basic_dispatch",
      },
      {
        label: "Operations Home",
        href: tenantSlug ? `/carrier/${tenantSlug}/admin` : "/carrier",
        feature: "basic_dispatch",
      },
      {
        label: "Leased Fleet",
        href: tenantSlug
          ? `/carrier/${tenantSlug}/leased-fleet-access`
          : "/carrier",
        feature: "basic_dispatch",
      },
    ],
  },
  {
    label: "Mobile",
    items: [
      {
        label: "Driver Mobile",
        href: "/mobile/app/driver",
        feature: "basic_dispatch",
      },
    ],
  },
  {
    label: "External",
    items: [
      {
        label: "Participant",
        href: "/external/participant/home",
        feature: "basic_dispatch",
      },
    ],
  },
  {
    label: "Authority",
    items: [
      {
        label: "Government",
        href: "/authority/government/home",
        feature: "basic_dispatch",
      },
      {
        label: "Law Enforcement",
        href: "/authority/law-enforcement/home",
        feature: "basic_dispatch",
      },
      {
        label: "Insurance",
        href: "/authority/insurance/home",
        feature: "basic_dispatch",
      },
    ],
  },
  {
    label: "Demo",
    items: [
      { label: "Tier 1", href: "/demo/tier-1", feature: "basic_dispatch" },
      { label: "Tier 2", href: "/demo/tier-2", feature: "basic_dispatch" },
      { label: "Tier 3", href: "/demo/tier-3", feature: "basic_dispatch" },
      { label: "Tier 4", href: "/demo/tier-4", feature: "basic_dispatch" },
      { label: "Tier 5", href: "/demo/tier-5", feature: "basic_dispatch" },
      { label: "Custom", href: "/demo/custom", feature: "basic_dispatch" },
      {
        label: "Leased Fleet Tier",
        href: tenantSlug
          ? `/carrier/${tenantSlug}/leased-fleet-access`
          : "/carrier",
        feature: "basic_dispatch",
      },
    ],
  },
];
