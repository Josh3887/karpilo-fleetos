export const platformCommandSections = [
  {
    key: "platform",
    title: "Platform",
    commands: [
      { key: "automation", label: "Automation", href: "/platform/automation", children: [
        { key: "actions", label: "Actions", href: "/platform/automation/actions" },
        { key: "logs", label: "Logs", href: "/platform/automation/logs" },
        { key: "rules", label: "Rules", href: "/platform/automation/rules" },
        { key: "simulator", label: "Simulator", href: "/platform/automation/simulator" },
        { key: "triggers", label: "Triggers", href: "/platform/automation/triggers" },
      ]},

      { key: "billing", label: "Billing", href: "/platform/billing" },
      { key: "branding", label: "Branding", href: "/platform/branding" },

      { key: "command-center", label: "Command Center", href: "/platform/command-center", children: [
        { key: "activity", label: "Activity", href: "/platform/command-center/activity" },
        { key: "pinned", label: "Pinned Entities", href: "/platform/command-center/pinned-entities" },
        { key: "quick", label: "Quick Actions", href: "/platform/command-center/quick-actions" },
        { key: "recent", label: "Recent Activity", href: "/platform/command-center/recent-activity" },
        { key: "search", label: "Search", href: "/platform/command-center/search" },
        { key: "status", label: "Status", href: "/platform/command-center/status" },
      ]},

      { key: "control", label: "Control", href: "/platform/control", children: [
        { key: "access-keys", label: "Access Keys", href: "/platform/control/access-keys" },
        { key: "feature-flags", label: "Feature Flags", href: "/platform/control/feature-flags" },
        { key: "logs", label: "Logs", href: "/platform/control/logs" },
        { key: "provisioning", label: "Provisioning", href: "/platform/control/provisioning" },
        { key: "subscriptions", label: "Subscriptions", href: "/platform/control/subscriptions" },
        { key: "tenants", label: "Tenants", href: "/platform/control/tenants" },
      ]},

      { key: "health", label: "Health", href: "/platform/health" },
      { key: "integrations", label: "Integrations", href: "/platform/integrations" },
      { key: "modules", label: "Modules", href: "/platform/modules" },

      { key: "notifications", label: "Notifications", href: "/platform/notifications", children: [
        { key: "alert-rules", label: "Alert Rules", href: "/platform/notifications/alert-rules" },
        { key: "channels", label: "Channels", href: "/platform/notifications/channels" },
        { key: "delivery", label: "Delivery Logs", href: "/platform/notifications/delivery-logs" },
        { key: "escalation", label: "Escalation", href: "/platform/notifications/escalation" },
        { key: "templates", label: "Templates", href: "/platform/notifications/templates" },
      ]},

      { key: "onboarding", label: "Onboarding", href: "/platform/onboarding" },

      { key: "registry", label: "Registry", href: "/platform/registry", children: [
        { key: "contacts", label: "Contacts", href: "/platform/registry/contacts" },
        { key: "contracts", label: "Contracts", href: "/platform/registry/contracts" },
        { key: "entities", label: "Entities", href: "/platform/registry/entities" },
        { key: "identifiers", label: "Identifiers", href: "/platform/registry/identifiers" },
        { key: "mappings", label: "Mappings", href: "/platform/registry/mappings" },
        { key: "policies", label: "Policies", href: "/platform/registry/policies" },
        { key: "presets", label: "Presets", href: "/platform/registry/presets" },
        { key: "relationships", label: "Relationships", href: "/platform/registry/relationships" },
        { key: "schemas", label: "Schemas", href: "/platform/registry/schemas" },
      ]},

      { key: "security", label: "Security", href: "/platform/security", children: [
        { key: "audit", label: "Audit", href: "/platform/security/audit" },
        { key: "authentication", label: "Authentication", href: "/platform/security/authentication" },
        { key: "authorization", label: "Authorization", href: "/platform/security/authorization" },
        { key: "identity", label: "Identity", href: "/platform/security/identity" },
        { key: "mfa", label: "MFA", href: "/platform/security/mfa" },
        { key: "policy-engine", label: "Policy Engine", href: "/platform/security/policy-engine" },
        { key: "sessions", label: "Sessions", href: "/platform/security/sessions" },
        { key: "testing-logs", label: "Testing Logs", href: "/platform/security/testing-logs" },
        { key: "trust-zones", label: "Trust Zones", href: "/platform/security/trust-zones" },
        { key: "zero-trust", label: "Zero Trust", href: "/platform/security/zero-trust" },
      ]},

      { key: "subscriptions", label: "Subscriptions", href: "/platform/subscriptions", children: [
        { key: "add-ons", label: "Add Ons", href: "/platform/subscriptions/add-ons" },
        { key: "billing-rules", label: "Billing Rules", href: "/platform/subscriptions/billing-rules" },
        { key: "credits", label: "Credits", href: "/platform/subscriptions/credits" },
        { key: "entitlements", label: "Entitlements", href: "/platform/subscriptions/entitlements" },
        { key: "external", label: "External", href: "/platform/subscriptions/external" },
        { key: "government", label: "Government", href: "/platform/subscriptions/government" },
        { key: "plans", label: "Plans", href: "/platform/subscriptions/plans" },
        { key: "settlements", label: "Settlements", href: "/platform/subscriptions/settlements" },
        { key: "subsidies", label: "Subsidies", href: "/platform/subscriptions/subsidies" },
        { key: "tenant", label: "Tenant", href: "/platform/subscriptions/tenant" },
        { key: "usage", label: "Usage", href: "/platform/subscriptions/usage" },
      ]},

      { key: "telemetry", label: "Telemetry", href: "/platform/telemetry", children: [
        { key: "baselines", label: "Baselines", href: "/platform/telemetry/baselines" },
        { key: "metrics", label: "Metrics", href: "/platform/telemetry/metrics" },
        { key: "milestones", label: "Milestones", href: "/platform/telemetry/milestones" },
        { key: "sessions", label: "Sessions", href: "/platform/telemetry/sessions" },
      ]},

      { key: "tenant-config", label: "Tenant Config", href: "/platform/tenant-config", children: [
        { key: "capability", label: "Capability Mapping", href: "/platform/tenant-config/capability-mapping" },
        { key: "disabled", label: "Disabled", href: "/platform/tenant-config/disabled" },
        { key: "enabled", label: "Enabled", href: "/platform/tenant-config/enabled" },
        { key: "entitlements", label: "Entitlements", href: "/platform/tenant-config/entitlements" },
        { key: "feature-flags", label: "Feature Flags", href: "/platform/tenant-config/feature-flags" },
        { key: "dependencies", label: "Module Dependencies", href: "/platform/tenant-config/module-dependencies" },
        { key: "overrides", label: "Overrides", href: "/platform/tenant-config/overrides" },
      ]},

      { key: "tenants", label: "Tenants", href: "/platform/tenants" },
      { key: "trust", label: "Trust", href: "/platform/trust" },
      { key: "users", label: "Users", href: "/platform/users" },
    ]
  }
];
