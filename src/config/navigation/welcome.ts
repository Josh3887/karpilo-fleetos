export const welcomeNavigation = [
  {
    label: "Start Here",
    items: [
      { label: "Demo Environment", href: "/demo/tier-1", open: true },
      { label: "Simulation Engine", href: "/simulation", open: true },
    ],
  },
  {
    label: "Carrier System",
    items: [
      { label: "Operations", href: "/carrier", open: false },
      { label: "Drivers", href: "/carrier", open: false },
      { label: "Equipment", href: "/carrier", open: false },
      { label: "Financials", href: "/carrier", open: false },
    ],
  },
  {
    label: "Leased Fleet",
    items: [
      { label: "Fleet Access", href: "/carrier", open: false },
      { label: "Dispatch", href: "/carrier", open: false },
      { label: "Settlements", href: "/carrier", open: false },
    ],
  },
  {
    label: "Mobile System",
    items: [
      { label: "Driver App", href: "/mobile/app/driver", open: false },
      { label: "ELD", href: "/mobile/app/driver/eld", open: false },
      {
        label: "Compliance",
        href: "/mobile/app/driver/compliance",
        open: false,
      },
    ],
  },
  {
    label: "External Access",
    items: [
      {
        label: "Participants",
        href: "/external/participant/home",
        open: false,
      },
      {
        label: "Documents",
        href: "/external/participant/documents",
        open: false,
      },
      {
        label: "Tracking",
        href: "/external/participant/tracking",
        open: false,
      },
    ],
  },
  {
    label: "Authority Systems",
    items: [
      { label: "Government", href: "/authority/government/home", open: false },
      { label: "Insurance", href: "/authority/insurance/home", open: false },
      {
        label: "Law Enforcement",
        href: "/authority/law-enforcement/home",
        open: false,
      },
    ],
  },
  {
    label: "Platform",
    items: [
      { label: "Developer Control", href: "/platform", open: false },
      { label: "Security", href: "/platform/security", open: false },
      { label: "Provisioning", href: "/platform/control/tenants", open: false },
    ],
  },
];
