import { welcomeNavigation } from "@/config/navigation/welcome";
import { platformNavigation } from "@/config/navigation/platform";
import { getCarrierNavigation } from "@/config/navigation/carrier";
export function getNavigationByMode(mode: string, tenantSlug?: string) {
  if (mode === "access") return welcomeNavigation;
  if (mode === "carrier") return getCarrierNavigation(tenantSlug);
  if (mode === "tenant") return getCarrierNavigation(tenantSlug);
  if (mode === "external") return getCarrierNavigation();
  if (mode === "authority") return getCarrierNavigation();
  if (mode === "mobile") return getCarrierNavigation();
  if (mode === "platform") return platformNavigation;
  return [];
}
