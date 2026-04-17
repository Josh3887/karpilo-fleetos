export type ShellMode = "tenant" | "platform" | "authority" | "external" | "mobile" | "demo" | "simulation" | "access" | "carrier";

export type ShellModeConfig = {
  shellTitle: string;
  heroEyebrow: string;
  heroHeadline: string;
  heroText: string;
};

export const shellModeConfig: Record<ShellMode, ShellModeConfig> = {
  tenant: {
    shellTitle: "Tenant Fleet Command",
    heroEyebrow: "Tenant Command Center",
    heroHeadline: "Digital fleet operations, armored by design.",
    heroText: "Explore the scaffolded platform, pressure-test route structure, and grow each system inside a live command shell.",
  },
  platform: {
    shellTitle: "Platform Command",
    heroEyebrow: "Platform Command",
    heroHeadline: "Control the system behind every fleet.",
    heroText: "Provision tenants, enforce policy, and operate the platform at scale.",
  },
  authority: {
    shellTitle: "Authority Command",
    heroEyebrow: "Authority Access Layer",
    heroHeadline: "Regulated access to carrier intelligence.",
    heroText: "Review, audit, and validate carrier activity through secure channels.",
  },
  external: {
    shellTitle: "External Access",
    heroEyebrow: "External Access Gateway",
    heroHeadline: "Connected access to carrier operations.",
    heroText: "Collaborate with carriers through structured external access.",
  },
  mobile: {
    shellTitle: "Mobile Command",
    heroEyebrow: "Mobile Command Interface",
    heroHeadline: "Driver-first operational interface.",
    heroText: "Operate in the field with real-time data, compliance, and execution tools.",
  },
  demo: {
    shellTitle: "Demo Environment",
    heroEyebrow: "Demo Environment",
    heroHeadline: "Explore the system in a controlled simulation.",
    heroText: "Demonstrate system capabilities and workflows without production impact.",
  },
  simulation: {
    shellTitle: "Simulation Engine",
    heroEyebrow: "Simulation Engine",
    heroHeadline: "Test full system behavior without time constraints.",
    heroText: "Simulate real-world operations and observe system-wide interactions.",
  },
  access: {
    shellTitle: "Secure Access",
    heroEyebrow: "Secure Entry Portal",
    heroHeadline: "Enter the system through verified access.",
    heroText: "Validate credentials and securely enter your assigned environment.",
  },
  carrier: {
    shellTitle: "Carrier Onboarding",
    heroEyebrow: "Carrier Onboarding",
    heroHeadline: "Build and configure your carrier foundation.",
    heroText: "Configure identity, compliance, and operational readiness before execution begins.",
  },
};
