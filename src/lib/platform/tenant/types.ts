export type TenantRecord = {
  slug: string;
  name: string;
  status: "draft" | "active" | "suspended";
  tier: "tier-1" | "tier-2" | "tier-3" | "tier-4" | "tier-5" | "custom";
  modules: string[];
  featureFlags: string[];
  allowedAccessScopes: ("carrier" | "leased_fleet" | "demo" | "platform")[];
  leasedFleetEnabled: boolean;
  leasedFleetInheritanceMode: "restricted" | "custom";
  allowedModules: string[];
  allowedCarrierPermissions: string[];
  allowedLeasedFleetPermissions: string[];
};
