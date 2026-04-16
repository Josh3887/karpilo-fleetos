export type AccessKeyScope = "carrier" | "leased_fleet" | "demo" | "platform";

export type AccessKeyRecord = {
  key: string;
  tenantSlug: string;
  tier: "tier-1" | "tier-2" | "tier-3" | "tier-4" | "tier-5" | "custom";
  active: boolean;
  createdAt: string;
  scope: AccessKeyScope;
  destination: string;
  leasedFleetSlug?: string;
  customFeatures?: string[];
  revokedAt?: string | null;
  expiresAt?: string | null;
};
