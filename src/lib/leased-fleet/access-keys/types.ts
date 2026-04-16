export type LeasedFleetAccessKeyRecord = {
  key: string;
  parentTenantSlug: string;
  leasedFleetSlug: string;
  tier: "leased-fleet";
  active: boolean;
  issuedByTenantUserId: string;
  permissionsProfile?: string;
  customFeatures?: string[];
  subsidizesParentTenant?: boolean;
  expiresAt?: string;
  createdAt: string;
};
