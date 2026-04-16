#!/usr/bin/env bash
set -euo pipefail

ROOT="."

echo "Scaffolding Karpilo FleetOS structure..."

mkdir -p "$ROOT/scripts/setup"

# -----------------------------
# helper functions
# -----------------------------
make_dir() {
  mkdir -p "$1"
}

make_page() {
  local dir="$1"
  mkdir -p "$dir"
  if [ ! -f "$dir/page.tsx" ]; then
    cat > "$dir/page.tsx" <<'EOF'
export default function Page() {
  return <div>Page</div>;
}
EOF
  fi
}

make_route() {
  local dir="$1"
  mkdir -p "$dir"
  if [ ! -f "$dir/route.ts" ]; then
    cat > "$dir/route.ts" <<'EOF'
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true });
}
EOF
  fi
}

make_gitkeep() {
  local dir="$1"
  mkdir -p "$dir"
  if [ ! -f "$dir/.gitkeep" ]; then
    touch "$dir/.gitkeep"
  fi
}

# -----------------------------
# root-level support structure
# -----------------------------
for dir in \
  public/icons \
  public/images \
  public/logos \
  public/fonts \
  public/manifests \
  scripts/migrations \
  scripts/seed \
  scripts/repair \
  scripts/export \
  scripts/simulation \
  docs/architecture \
  docs/product \
  docs/api \
  docs/compliance \
  docs/financials \
  docs/operations \
  supabase/migrations \
  supabase/functions \
  supabase/policies \
  tests/unit \
  tests/integration \
  tests/e2e \
  tests/contracts \
  tests/replay \
  tests/load \
  tests/chaos \
  tests/security \
  tests/fixtures \
  tests/mocks \
  tests/harness
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/components
# -----------------------------
for dir in \
  src/components/ui \
  src/components/layout \
  src/components/navigation \
  src/components/records \
  src/components/audit \
  src/components/evidence \
  src/components/workflow \
  src/components/exceptions \
  src/components/communication \
  src/components/mobile \
  src/components/charts \
  src/components/maps \
  src/components/domain \
  src/components/financial \
  src/components/compliance \
  src/components/operations \
  src/components/asset-service \
  src/components/incident-case
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/globals
# -----------------------------
for dir in \
  src/globals/layout \
  src/globals/header \
  src/globals/footer \
  src/globals/branding \
  src/globals/providers \
  src/globals/exports \
  src/globals/preview \
  src/globals/styles \
  src/globals/metadata \
  src/globals/errors \
  src/globals/notifications \
  src/globals/modals \
  src/globals/command
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/design
# -----------------------------
for dir in \
  src/design/tokens \
  src/design/themes \
  src/design/icons \
  src/design/illustrations
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/config
# -----------------------------
for dir in \
  src/config/environment \
  src/config/runtime \
  src/config/api \
  src/config/database \
  src/config/storage \
  src/config/workers \
  src/config/security \
  src/config/logging \
  src/config/monitoring \
  src/config/routing \
  src/config/deployment \
  src/config/feature-flags
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/analytics
# -----------------------------
for dir in \
  src/analytics/events \
  src/analytics/telemetry \
  src/analytics/metrics \
  src/analytics/tracing \
  src/analytics/dashboards \
  src/analytics/kpi \
  src/analytics/anomaly-detection \
  src/analytics/scheduled-reports \
  src/analytics/exports
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/hooks
# -----------------------------
for dir in \
  src/hooks/identity-access \
  src/hooks/tenant-platform \
  src/hooks/workflow-orchestration \
  src/hooks/conflict-resolution \
  src/hooks/document-evidence \
  src/hooks/financial \
  src/hooks/compliance-authority \
  src/hooks/operations \
  src/hooks/asset-service \
  src/hooks/incident-case \
  src/hooks/mobility-sync \
  src/hooks/integration-reliability \
  src/hooks/ui \
  src/hooks/system
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/store
# -----------------------------
for dir in \
  src/store/ui \
  src/store/session \
  src/store/tenant \
  src/store/workflow \
  src/store/conflicts \
  src/store/documents \
  src/store/financial \
  src/store/compliance \
  src/store/operations \
  src/store/assets \
  src/store/incidents \
  src/store/mobility \
  src/store/integrations \
  src/store/analytics
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/lib
# -----------------------------
for dir in \
  src/lib/auth \
  src/lib/permissions \
  src/lib/routing \
  src/lib/formatting \
  src/lib/validation \
  src/lib/domain-colors \
  src/lib/feature-flags \
  src/lib/audit \
  src/lib/uploads \
  src/lib/exports \
  src/lib/temp
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/types
# -----------------------------
for dir in \
  src/types/shared \
  src/types/identity-access \
  src/types/tenant-platform \
  src/types/workflow-orchestration \
  src/types/conflict-resolution \
  src/types/document-evidence \
  src/types/financial \
  src/types/compliance-authority \
  src/types/operations \
  src/types/asset-service \
  src/types/incident-case \
  src/types/mobility-sync \
  src/types/integration-reliability
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/storage
# -----------------------------
for dir in \
  src/storage/buckets/vaulted-vitals \
  src/storage/buckets/usadefense \
  src/storage/buckets/financial-records \
  src/storage/buckets/general-documents \
  src/storage/intake \
  src/storage/validation \
  src/storage/sanitization \
  src/storage/chunking \
  src/storage/compression \
  src/storage/previews \
  src/storage/signed-urls \
  src/storage/quarantine \
  src/storage/malware-scan \
  src/storage/retention \
  src/storage/deletion \
  src/storage/restore \
  src/storage/encryption \
  src/storage/audit
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# src/engines
# -----------------------------
for dir in \
  src/engines/identity-access/auth \
  src/engines/identity-access/sessions \
  src/engines/identity-access/mfa \
  src/engines/identity-access/roles \
  src/engines/identity-access/permissions \
  src/engines/identity-access/policies \
  src/engines/identity-access/enforcement \
  src/engines/identity-access/tenant-isolation \
  src/engines/identity-access/external-access \
  src/engines/identity-access/audit \
  src/engines/tenant-platform/tenants \
  src/engines/tenant-platform/branding \
  src/engines/tenant-platform/subscriptions \
  src/engines/tenant-platform/tiers \
  src/engines/tenant-platform/entitlements \
  src/engines/tenant-platform/overrides \
  src/engines/tenant-platform/feature-flags \
  src/engines/tenant-platform/module-dependencies \
  src/engines/tenant-platform/capability-mapping \
  src/engines/workflow-orchestration/workflows \
  src/engines/workflow-orchestration/approvals \
  src/engines/workflow-orchestration/lifecycle \
  src/engines/workflow-orchestration/state-machines \
  src/engines/workflow-orchestration/triggers \
  src/engines/workflow-orchestration/actions \
  src/engines/workflow-orchestration/schedulers \
  src/engines/workflow-orchestration/queues \
  src/engines/workflow-orchestration/dependencies \
  src/engines/workflow-orchestration/retries \
  src/engines/conflict-resolution/exceptions \
  src/engines/conflict-resolution/disputes \
  src/engines/conflict-resolution/reconciliation \
  src/engines/conflict-resolution/mismatches \
  src/engines/conflict-resolution/holds \
  src/engines/conflict-resolution/flags \
  src/engines/conflict-resolution/retry \
  src/engines/conflict-resolution/resolution \
  src/engines/conflict-resolution/audit \
  src/engines/document-evidence/library \
  src/engines/document-evidence/uploads \
  src/engines/document-evidence/downloads \
  src/engines/document-evidence/templates \
  src/engines/document-evidence/reports \
  src/engines/document-evidence/packets \
  src/engines/document-evidence/signatures \
  src/engines/document-evidence/annotations \
  src/engines/document-evidence/evidence \
  src/engines/document-evidence/chain-of-custody \
  src/engines/document-evidence/legal-hold \
  src/engines/document-evidence/retention \
  src/engines/document-evidence/export-log \
  src/engines/financial/payroll \
  src/engines/financial/settlements \
  src/engines/financial/receivables \
  src/engines/financial/payables \
  src/engines/financial/accounting \
  src/engines/financial/tax \
  src/engines/financial/pricing \
  src/engines/financial/audit \
  src/engines/financial/exports \
  src/engines/financial/reconciliation \
  src/engines/compliance-authority/dot \
  src/engines/compliance-authority/fmcsa \
  src/engines/compliance-authority/safety \
  src/engines/compliance-authority/audits \
  src/engines/compliance-authority/findings \
  src/engines/compliance-authority/corrective-actions \
  src/engines/compliance-authority/authority \
  src/engines/compliance-authority/permits \
  src/engines/compliance-authority/cab-cards \
  src/engines/compliance-authority/credentials \
  src/engines/compliance-authority/expirations \
  src/engines/compliance-authority/hazmat \
  src/engines/operations/dispatch \
  src/engines/operations/loads \
  src/engines/operations/trips \
  src/engines/operations/tracking \
  src/engines/operations/navigation \
  src/engines/operations/arrivals-departures \
  src/engines/operations/detention-layover \
  src/engines/operations/breakdowns \
  src/engines/operations/fuel \
  src/engines/operations/cash-advances \
  src/engines/operations/shipment-visibility \
  src/engines/operations/service-request \
  src/engines/asset-service/units \
  src/engines/asset-service/trailers \
  src/engines/asset-service/apu \
  src/engines/asset-service/assignments \
  src/engines/asset-service/maintenance \
  src/engines/asset-service/inspections \
  src/engines/asset-service/defects \
  src/engines/asset-service/service-requests \
  src/engines/asset-service/work-orders \
  src/engines/asset-service/vendors \
  src/engines/asset-service/parts \
  src/engines/asset-service/inventory \
  src/engines/incident-case/accidents \
  src/engines/incident-case/criminal \
  src/engines/incident-case/osd \
  src/engines/incident-case/claims \
  src/engines/incident-case/liability \
  src/engines/incident-case/evidence \
  src/engines/incident-case/chain-of-custody \
  src/engines/incident-case/timeline \
  src/engines/incident-case/linked-records \
  src/engines/incident-case/audit \
  src/engines/mobility-sync/driver-app \
  src/engines/mobility-sync/offline \
  src/engines/mobility-sync/local-drafts \
  src/engines/mobility-sync/sync-queue \
  src/engines/mobility-sync/pending-sync \
  src/engines/mobility-sync/failed-sync \
  src/engines/mobility-sync/retry \
  src/engines/mobility-sync/recovery \
  src/engines/mobility-sync/capture \
  src/engines/mobility-sync/receipts \
  src/engines/integration-reliability/api \
  src/engines/integration-reliability/external-platforms \
  src/engines/integration-reliability/contracts \
  src/engines/integration-reliability/schemas \
  src/engines/integration-reliability/payload-validation \
  src/engines/integration-reliability/idempotency \
  src/engines/integration-reliability/delivery \
  src/engines/integration-reliability/webhooks \
  src/engines/integration-reliability/retries \
  src/engines/integration-reliability/replay \
  src/engines/integration-reliability/reconciliation \
  src/engines/integration-reliability/rate-limits \
  src/engines/integration-reliability/sandbox \
  src/engines/integration-reliability/simulation \
  src/engines/integration-reliability/audit
do
  make_gitkeep "$ROOT/$dir"
done

# -----------------------------
# app routes missing from deeper blueprint
# -----------------------------
for dir in \
  src/app/platform/tenant-config \
  src/app/platform/tenant-config/overrides \
  src/app/platform/tenant-config/entitlements \
  src/app/platform/tenant-config/enabled \
  src/app/platform/tenant-config/disabled \
  src/app/platform/tenant-config/module-dependencies \
  src/app/platform/tenant-config/feature-flags \
  src/app/platform/tenant-config/capability-mapping \
  src/app/platform/subscriptions/tenant \
  src/app/platform/subscriptions/external \
  src/app/platform/subscriptions/government \
  src/app/platform/subscriptions/plans \
  src/app/platform/subscriptions/entitlements \
  src/app/platform/subscriptions/add-ons \
  src/app/platform/subscriptions/usage \
  src/app/platform/subscriptions/billing-rules \
  src/app/platform/subscriptions/subsidies \
  src/app/platform/subscriptions/credits \
  src/app/platform/subscriptions/settlements \
  src/app/platform/automation/rules \
  src/app/platform/automation/triggers \
  src/app/platform/automation/actions \
  src/app/platform/automation/logs \
  src/app/platform/automation/simulator \
  src/app/platform/notifications/templates \
  src/app/platform/notifications/channels \
  src/app/platform/notifications/delivery-logs \
  src/app/platform/notifications/escalation \
  src/app/platform/notifications/alert-rules \
  src/app/platform/registry/entities \
  src/app/platform/registry/contacts \
  src/app/platform/registry/relationships \
  src/app/platform/registry/identifiers \
  src/app/platform/registry/mappings \
  src/app/platform/registry/contracts \
  src/app/platform/registry/schemas \
  src/app/platform/registry/presets \
  src/app/platform/registry/policies \
  src/app/platform/command-center/search \
  src/app/platform/command-center/quick-actions \
  src/app/platform/command-center/recent-activity \
  src/app/platform/command-center/pinned-entities \
  src/app/platform/command-center/activity \
  src/app/platform/command-center/status \
  src/app/platform/security/identity \
  src/app/platform/security/authentication \
  src/app/platform/security/authorization \
  src/app/platform/security/zero-trust \
  src/app/platform/security/trust-zones \
  src/app/platform/security/policy-engine \
  src/app/platform/security/sessions \
  src/app/platform/security/mfa \
  src/app/carrier/[tenantSlug]/admin/activity \
  src/app/carrier/[tenantSlug]/admin/alerts \
  src/app/carrier/[tenantSlug]/admin/operations/event-log \
  src/app/carrier/[tenantSlug]/admin/bol \
  src/app/carrier/[tenantSlug]/admin/bol/drafts \
  src/app/carrier/[tenantSlug]/admin/bol/review \
  src/app/carrier/[tenantSlug]/admin/bol/approvals \
  src/app/carrier/[tenantSlug]/admin/bol/published \
  src/app/carrier/[tenantSlug]/admin/bol/voided \
  src/app/carrier/[tenantSlug]/admin/bol/reissued \
  src/app/carrier/[tenantSlug]/admin/bol/packets \
  src/app/carrier/[tenantSlug]/admin/bol/uploads \
  src/app/carrier/[tenantSlug]/admin/bol/downloads \
  src/app/carrier/[tenantSlug]/admin/drivers/onboarding \
  src/app/carrier/[tenantSlug]/admin/drivers/notes \
  src/app/carrier/[tenantSlug]/admin/drivers/documents \
  src/app/carrier/[tenantSlug]/admin/compliance/policies \
  src/app/carrier/[tenantSlug]/admin/compliance/procedures \
  src/app/carrier/[tenantSlug]/admin/financials/accounting \
  src/app/carrier/[tenantSlug]/admin/financials/tax \
  src/app/carrier/[tenantSlug]/admin/documents/reports \
  src/app/carrier/[tenantSlug]/admin/documents/exports \
  src/app/mobile/app/driver \
  src/app/mobile/app/driver/dashboard \
  src/app/mobile/app/driver/dispatch \
  src/app/mobile/app/driver/loads \
  src/app/mobile/app/driver/trips \
  src/app/mobile/app/driver/tracking \
  src/app/mobile/app/driver/navigation \
  src/app/mobile/app/driver/eld \
  src/app/mobile/app/driver/bol \
  src/app/mobile/app/driver/bol/active \
  src/app/mobile/app/driver/bol/pickup \
  src/app/mobile/app/driver/bol/delivery \
  src/app/mobile/app/driver/bol/signatures \
  src/app/mobile/app/driver/bol/attachments \
  src/app/mobile/app/driver/bol/fallback \
  src/app/mobile/app/driver/incidents \
  src/app/mobile/app/driver/incidents/accidents \
  src/app/mobile/app/driver/incidents/criminal \
  src/app/mobile/app/driver/incidents/osd \
  src/app/mobile/app/driver/incidents/evidence \
  src/app/mobile/app/driver/compliance \
  src/app/mobile/app/driver/compliance/logs \
  src/app/mobile/app/driver/compliance/inspections \
  src/app/mobile/app/driver/compliance/violations \
  src/app/mobile/app/driver/compliance/authority \
  src/app/mobile/app/driver/compliance/permits \
  src/app/mobile/app/driver/compliance/cab-card \
  src/app/mobile/app/driver/compliance/insurance \
  src/app/mobile/app/driver/compliance/hazmat \
  src/app/mobile/app/driver/compliance/alerts \
  src/app/mobile/app/driver/compliance/active-load \
  src/app/mobile/app/driver/compliance/placards \
  src/app/mobile/app/driver/compliance/routing \
  src/app/mobile/app/driver/compliance/emergency \
  src/app/mobile/app/driver/equipment \
  src/app/mobile/app/driver/equipment/assigned-unit \
  src/app/mobile/app/driver/equipment/inspections \
  src/app/mobile/app/driver/equipment/defects \
  src/app/mobile/app/driver/equipment/maintenance \
  src/app/mobile/app/driver/equipment/service-status \
  src/app/mobile/app/driver/service \
  src/app/mobile/app/driver/service/request \
  src/app/mobile/app/driver/service/history \
  src/app/mobile/app/driver/financial-lite \
  src/app/mobile/app/driver/financial-lite/expenses \
  src/app/mobile/app/driver/financial-lite/fuel \
  src/app/mobile/app/driver/financial-lite/settlements \
  src/app/mobile/app/driver/communication \
  src/app/mobile/app/driver/communication/dispatch-comms \
  src/app/mobile/app/driver/communication/alerts \
  src/app/mobile/app/driver/workforce \
  src/app/mobile/app/driver/workforce/time-off \
  src/app/mobile/app/driver/workforce/benefits \
  src/app/mobile/app/driver/profile \
  src/app/mobile/app/driver/support \
  src/app/mobile/app/driver/offline \
  src/app/mobile/app/driver/local-drafts \
  src/app/mobile/app/driver/pending-sync \
  src/app/mobile/app/driver/failed-sync \
  src/app/mobile/app/driver/retry \
  src/app/mobile/app/driver/recovery \
  src/app/mobile/app/driver/receipts-pending \
  src/app/external/participant/home \
  src/app/external/participant/shipments \
  src/app/external/participant/tracking \
  src/app/external/participant/bol \
  src/app/external/participant/pod \
  src/app/external/participant/documents \
  src/app/external/participant/receipts \
  src/app/external/participant/issues \
  src/app/external/participant/communication \
  src/app/external/participant/access \
  src/app/external/participant/support \
  src/app/authority/government/home \
  src/app/authority/government/regulatory-exchange \
  src/app/authority/government/audits \
  src/app/authority/government/inspections \
  src/app/authority/government/compliance-review \
  src/app/authority/government/submissions \
  src/app/authority/government/permits-authority \
  src/app/authority/government/hazmat \
  src/app/authority/government/tax-exchange \
  src/app/authority/government/safety-events \
  src/app/authority/government/agency-access \
  src/app/authority/law-enforcement/home \
  src/app/authority/law-enforcement/accident-cases \
  src/app/authority/law-enforcement/criminal-cases \
  src/app/authority/law-enforcement/inspections \
  src/app/authority/law-enforcement/violations \
  src/app/authority/law-enforcement/evidence \
  src/app/authority/law-enforcement/police-reports \
  src/app/authority/law-enforcement/requests \
  src/app/authority/law-enforcement/audit-access \
  src/app/authority/law-enforcement/access \
  src/app/authority/insurance/home \
  src/app/authority/insurance/claims \
  src/app/authority/insurance/assigned-cases \
  src/app/authority/insurance/damage-evidence \
  src/app/authority/insurance/repair-estimates \
  src/app/authority/insurance/cargo-claims \
  src/app/authority/insurance/liability \
  src/app/authority/insurance/settlements \
  src/app/authority/insurance/policies \
  src/app/authority/insurance/requests \
  src/app/authority/insurance/audit-access \
  src/app/authority/insurance/access
do
  make_page "$ROOT/$dir"
done

# -----------------------------
# api routes
# -----------------------------
for dir in \
  src/app/api/auth \
  src/app/api/tenant \
  src/app/api/external-platforms \
  src/app/api/contracts \
  src/app/api/access-map \
  src/app/api/schemas \
  src/app/api/event-registry \
  src/app/api/rate-limits \
  src/app/api/payload-validation \
  src/app/api/key-rotation \
  src/app/api/delivery-logs \
  src/app/api/sandbox \
  src/app/api/participant \
  src/app/api/government \
  src/app/api/law-enforcement \
  src/app/api/insurance
do
  make_route "$ROOT/$dir"
done

echo "Scaffold complete."