import { routePolicy } from "./routePolicy";

export function resolveRoutePolicy(pathname: string) {
  for (const [route, policy] of Object.entries(routePolicy)) {
    const regex = new RegExp("^" + route.replace(/:\w+/g, "[^/]+") + "$");
    if (regex.test(pathname)) return policy;
  }
  return null;
}
