export const routePolicy: Record<string, { module?: string; permission?: string }> = {
  "/carrier/:tenantSlug/admin/financials": { module: "financials", permission: "view_financials" },
  "/carrier/:tenantSlug/admin/drivers": { module: "drivers", permission: "manage_drivers" },
  "/carrier/:tenantSlug/admin/equipment": { module: "equipment", permission: "manage_equipment" },
};
