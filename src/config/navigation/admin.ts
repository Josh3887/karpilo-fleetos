export const getAdminNavigation = (tenantSlug: string) => [
  {
    label: "Core",
    items: [
      { label: "Dashboard", path: `/carrier/${tenantSlug}/admin/dashboard` },
      { label: "Activity", path: `/carrier/${tenantSlug}/admin/activity` },
      { label: "Alerts", path: `/carrier/${tenantSlug}/admin/alerts` },
    ],
  },
  {
    label: "Operations",
    items: [
      { label: "Dispatch", path: `/carrier/${tenantSlug}/admin/operations/dispatch` },
      { label: "Loads", path: `/carrier/${tenantSlug}/admin/operations/loads` },
      { label: "Trips", path: `/carrier/${tenantSlug}/admin/operations/trips` },
      { label: "Tracking", path: `/carrier/${tenantSlug}/admin/operations/tracking` },
      { label: "Fuel", path: `/carrier/${tenantSlug}/admin/operations/fuel` },
    ],
  },
  {
    label: "Financials",
    items: [
      { label: "Accounting", path: `/carrier/${tenantSlug}/admin/financials/accounting` },
      { label: "Payroll", path: `/carrier/${tenantSlug}/admin/financials/payroll` },
      { label: "Settlements", path: `/carrier/${tenantSlug}/admin/financials/settlements` },
      { label: "Payables", path: `/carrier/${tenantSlug}/admin/financials/payables` },
      { label: "Receivables", path: `/carrier/${tenantSlug}/admin/financials/receivables` },
      { label: "Tax", path: `/carrier/${tenantSlug}/admin/financials/tax` },
    ],
  },
  {
    label: "Drivers",
    items: [
      { label: "Directory", path: `/carrier/${tenantSlug}/admin/drivers/directory` },
      { label: "Profiles", path: `/carrier/${tenantSlug}/admin/drivers/profiles` },
      { label: "Onboarding", path: `/carrier/${tenantSlug}/admin/drivers/onboarding` },
      { label: "Permissions", path: `/carrier/${tenantSlug}/admin/drivers/permissions` },
    ],
  },
  {
    label: "Equipment",
    items: [
      { label: "Fleet", path: `/carrier/${tenantSlug}/admin/equipment` },
      { label: "Maintenance", path: `/carrier/${tenantSlug}/admin/equipment/maintenance` },
      { label: "Acquisition", path: `/carrier/${tenantSlug}/admin/equipment/acquisition` },
      { label: "Sales", path: `/carrier/${tenantSlug}/admin/equipment/sales` },
    ],
  },
  {
    label: "Compliance",
    items: [
      { label: "DOT", path: `/carrier/${tenantSlug}/admin/compliance/dot` },
      { label: "FMCSA", path: `/carrier/${tenantSlug}/admin/compliance/fmcsa` },
      { label: "Safety", path: `/carrier/${tenantSlug}/admin/compliance/safety` },
      { label: "Policies", path: `/carrier/${tenantSlug}/admin/compliance/policies` },
    ],
  },
  {
    label: "Documents",
    items: [
      { label: "Library", path: `/carrier/${tenantSlug}/admin/documents/library` },
      { label: "Uploads", path: `/carrier/${tenantSlug}/admin/documents/uploads` },
      { label: "Templates", path: `/carrier/${tenantSlug}/admin/documents/templates` },
      { label: "Reports", path: `/carrier/${tenantSlug}/admin/documents/reports` },
    ],
  },
  {
    label: "Media",
    items: [
      { label: "Broadcast", path: `/carrier/${tenantSlug}/admin/communication/media` },
      { label: "Media Intel", path: `/carrier/${tenantSlug}/admin/operations/media-intel` },
    ],
  },
  {
    label: "System",
    items: [
      { label: "Automation", path: "/platform/automation" },
      { label: "Integrations", path: "/platform/integrations" },
      { label: "Security", path: "/platform/security" },
      { label: "Configuration", path: "/platform/tenant-config" },
    ],
  },
];
