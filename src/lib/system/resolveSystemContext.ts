export type SystemDomain =
  | "welcome"
  | "access"
  | "platform"
  | "carrier"
  | "mobile"
  | "external"
  | "authority"
  | "demo"
  | "simulation"
  | "unknown";

export type SystemContext = {
  domain: SystemDomain;
  isWelcome: boolean;
  isAccess: boolean;
  isPlatform: boolean;
  isCarrier: boolean;
  isExchangeSurface: boolean;
  isDemo: boolean;
  isSimulation: boolean;
  requiresAuth: boolean;
  restricted: boolean;
};

export function resolveSystemContext(route: string): SystemContext {
  // ROOT / WELCOME
  if (route === "/" || route.startsWith("/home")) {
    return {
      domain: "welcome",
      isWelcome: true,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: false,
      isDemo: false,
      isSimulation: false,
      requiresAuth: false,
      restricted: false,
    };
  }

  // ACCESS
  if (route.startsWith("/access")) {
    return {
      domain: "access",
      isWelcome: false,
      isAccess: true,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: false,
      isDemo: false,
      isSimulation: false,
      requiresAuth: false,
      restricted: true,
    };
  }

  // PLATFORM
  if (route.startsWith("/platform")) {
    return {
      domain: "platform",
      isWelcome: false,
      isAccess: false,
      isPlatform: true,
      isCarrier: false,
      isExchangeSurface: false,
      isDemo: false,
      isSimulation: false,
      requiresAuth: true,
      restricted: true,
    };
  }

  // CARRIER
  if (route.startsWith("/carrier")) {
    return {
      domain: "carrier",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: true,
      isExchangeSurface: false,
      isDemo: false,
      isSimulation: false,
      requiresAuth: true,
      restricted: false,
    };
  }

  // MOBILE
  if (route.startsWith("/mobile")) {
    return {
      domain: "mobile",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: true,
      isDemo: false,
      isSimulation: false,
      requiresAuth: true,
      restricted: false,
    };
  }

  // EXTERNAL
  if (route.startsWith("/external")) {
    return {
      domain: "external",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: true,
      isDemo: false,
      isSimulation: false,
      requiresAuth: true,
      restricted: false,
    };
  }

  // AUTHORITY
  if (route.startsWith("/authority")) {
    return {
      domain: "authority",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: true,
      isDemo: false,
      isSimulation: false,
      requiresAuth: true,
      restricted: false,
    };
  }

  // DEMO
  if (route.startsWith("/demo")) {
    return {
      domain: "demo",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: false,
      isDemo: true,
      isSimulation: false,
      requiresAuth: false,
      restricted: false,
    };
  }

  // SIMULATION
  if (route.startsWith("/simulation")) {
    return {
      domain: "simulation",
      isWelcome: false,
      isAccess: false,
      isPlatform: false,
      isCarrier: false,
      isExchangeSurface: false,
      isDemo: false,
      isSimulation: true,
      requiresAuth: true,
      restricted: true,
    };
  }

  // DEFAULT
  return {
    domain: "unknown",
    isWelcome: false,
    isAccess: false,
    isPlatform: false,
    isCarrier: false,
    isExchangeSurface: false,
    isDemo: false,
    isSimulation: false,
    requiresAuth: false,
    restricted: false,
  };
}
