#!/usr/bin/env bash
set -euo pipefail

echo "Scaffolding full Karpilo FleetOS structure..."

mkdir -p \
public/{icons,images,logos,fonts,manifests} \
scripts/{setup,migrations,seed,repair,export,simulation} \
docs/{architecture,product,api,compliance,financials,operations} \
supabase/{migrations,functions,policies} \
tests/{unit,integration,e2e,contracts,replay,load,chaos,security,fixtures,mocks,harness}

touch supabase/seed.sql supabase/config.toml

mkdir -p \
src/app/'(public)'/{home,about,contact,login,invite,reset-password,splash,careers,'[tenantSlug]',apply} \
src/app/platform/{onboarding,tenants,branding,modules,users,integrations,trust,health,billing,subscriptions,automation,notifications,registry,command-center,security,tenant-config} \
src/app/platform/tenants/'[tenantSlug]' \
src/app/platform/tenant-config/{overrides,entitlements,enabled,disabled,module-dependencies,feature-flags,capability-mapping} \
src/app/platform/subscriptions/{tenant,external,government,plans,entitlements,add-ons,usage,billing-rules,subsidies,credits,settlements} \
src/app/platform/automation/{rules,triggers,actions,logs,simulator} \
src/app/platform/notifications/{templates,channels,delivery-logs,escalation,alert-rules} \
src/app/platform/registry/{entities,contacts,relationships,identifiers,mappings,contracts,schemas,presets,policies} \
src/app/platform/command-center/{search,quick-actions,recent-activity,pinned-entities,activity,status} \
src/app/platform/security/{identity,authentication,authorization,zero-trust,trust-zones,policy-engine,sessions,mfa} \
src/app/carrier/'[tenantSlug]'/admin/{dashboard,activity,alerts,operations,bol,drivers,compliance,equipment,service,financials,documents,incidents} \
src/app/carrier/'[tenantSlug]'/admin/operations/{dispatch,loads,trips,tracking,event-log} \
src/app/carrier/'[tenantSlug]'/admin/bol/{drafts,review,approvals,published,voided,reissued,packets,uploads,downloads} \
src/app/carrier/'[tenantSlug]'/admin/drivers/{directory,profiles,onboarding,permissions,notes,documents} \
src/app/carrier/'[tenantSlug]'/admin/compliance/{dot,fmcsa,safety,policies,procedures} \
src/app/carrier/'[tenantSlug]'/admin/equipment/{units,trailers,maintenance} \
src/app/carrier/'[tenantSlug]'/admin/service/{requests,work-orders} \
src/app/carrier/'[tenantSlug]'/admin/financials/{payroll,settlements,receivables,payables,accounting,tax} \
src/app/carrier/'[tenantSlug]'/admin/documents/{library,uploads,templates,reports,exports} \
src/app/carrier/'[tenantSlug]'/admin/incidents/{accidents,criminal,osd} \
src/app/mobile/app/driver/{dashboard,dispatch,loads,trips,tracking,navigation,eld,incidents,compliance,equipment,service,financial-lite,communication,workforce,profile,support,offline,local-drafts,pending-sync,failed-sync,retry,recovery,receipts-pending} \
src/app/mobile/app/driver/bol/{active,pickup,delivery,signatures,attachments,fallback} \
src/app/mobile/app/driver/incidents/{accidents,criminal,osd,evidence} \
src/app/mobile/app/driver/compliance/{logs,inspections,violations,authority,permits,cab-card,insurance,hazmat,alerts,active-load,placards,routing,emergency} \
src/app/mobile/app/driver/equipment/{assigned-unit,inspections,defects,maintenance,service-status} \
src/app/mobile/app/driver/service/{request,history} \
src/app/mobile/app/driver/financial-lite/{expenses,fuel,settlements} \
src/app/mobile/app/driver/communication/{dispatch-comms,alerts} \
src/app/mobile/app/driver/workforce/{time-off,benefits} \
src/app/external/participant/{home,shipments,tracking,bol,pod,documents,receipts,issues,communication,access,support} \
src/app/authority/government/{home,regulatory-exchange,audits,inspections,compliance-review,submissions,permits-authority,hazmat,tax-exchange,safety-events,agency-access} \
src/app/authority/law-enforcement/{home,accident-cases,criminal-cases,inspections,violations,evidence,police-reports,requests,audit-access,access} \
src/app/authority/insurance/{home,claims,assigned-cases,damage-evidence,repair-estimates,cargo-claims,liability,settlements,policies,requests,audit-access,access} \
src/app/demo/{tier-1,tier-2,tier-3,tier-4,tier-5,custom} \
src/app/api/{auth,tenant,external-platforms,contracts,access-map,schemas,event-registry,rate-limits,payload-validation,key-rotation,delivery-logs,sandbox,participant,government,law-enforcement,insurance,service-request,ai} \
src/components/{ui,layout,navigation,records,audit,evidence,workflow,exceptions,communication,mobile,charts,maps,domain,financial,compliance,operations,asset-service,incident-case} \
src/globals/{layout,header,footer,branding,providers,exports,preview,styles,metadata,errors,notifications,modals,command} \
src/design/{tokens,themes,icons,illustrations} \
src/config/{environment,runtime,api,database,storage,workers,security,logging,monitoring,routing,deployment,feature-flags} \
src/analytics/{events,telemetry,metrics,tracing,dashboards,kpi,anomaly-detection,scheduled-reports,exports} \
src/hooks/{identity-access,tenant-platform,workflow-orchestration,conflict-resolution,document-evidence,financial,compliance-authority,operations,asset-service,incident-case,mobility-sync,integration-reliability,ui,system,iation-core} \
src/store/{ui,session,tenant,workflow,conflicts,documents,financial,compliance,operations,assets,incidents,mobility,integrations,analytics} \
src/lib/{auth,permissions,routing,formatting,validation,domain-colors,feature-flags,audit,uploads,exports,temp} \
src/types/{shared,identity-access,tenant-platform,workflow-orchestration,conflict-resolution,document-evidence,financial,compliance-authority,operations,asset-service,incident-case,mobility-sync,integration-reliability,iation-core} \
src/storage/{buckets,intake,validation,sanitization,chunking,compression,previews,signed-urls,quarantine,malware-scan,retention,deletion,restore,encryption,audit} \
src/storage/buckets/{vaulted-vitals,usadefense,financial-records,general-documents} \
src/engines/{identity-access,tenant-platform,workflow-orchestration,conflict-resolution,document-evidence,financial,compliance-authority,operations,asset-service,incident-case,mobility-sync,integration-reliability,iation-core} \
src/engines/identity-access/{auth,sessions,mfa,roles,permissions,policies,enforcement,tenant-isolation,external-access,audit} \
src/engines/tenant-platform/{tenants,branding,subscriptions,tiers,entitlements,overrides,feature-flags,module-dependencies,capability-mapping} \
src/engines/workflow-orchestration/{workflows,approvals,lifecycle,state-machines,triggers,actions,schedulers,queues,dependencies,retries} \
src/engines/conflict-resolution/{exceptions,disputes,reconciliation,mismatches,holds,flags,retry,resolution,audit} \
src/engines/document-evidence/{library,uploads,downloads,templates,reports,packets,signatures,annotations,evidence,chain-of-custody,legal-hold,retention,export-log} \
src/engines/financial/{payroll,settlements,receivables,payables,accounting,tax,pricing,audit,exports,reconciliation} \
src/engines/compliance-authority/{dot,fmcsa,safety,audits,findings,corrective-actions,authority,permits,cab-cards,credentials,expirations,hazmat} \
src/engines/operations/{dispatch,loads,trips,tracking,navigation,arrivals-departures,detention-layover,breakdowns,fuel,cash-advances,shipment-visibility,service-request} \
src/engines/asset-service/{units,trailers,apu,assignments,maintenance,inspections,defects,service-requests,work-orders,vendors,parts,inventory} \
src/engines/incident-case/{accidents,criminal,osd,claims,liability,evidence,chain-of-custody,timeline,linked-records,audit} \
src/engines/mobility-sync/{driver-app,offline,local-drafts,sync-queue,pending-sync,failed-sync,retry,recovery,capture,receipts} \
src/engines/integration-reliability/{api,external-platforms,contracts,schemas,payload-validation,idempotency,delivery,webhooks,retries,replay,reconciliation,rate-limits,sandbox,simulation,audit} \
src/engines/iation-core/{orchestration,classification,recommendations,explanations,prompting,tool-routing,audit}

# Root app pages
touch \
src/app/page.tsx \
src/app/layout.tsx \
src/app/'(public)'/page.tsx \
src/app/platform/page.tsx \
src/app/carrier/'[tenantSlug]'/admin/page.tsx \
src/app/mobile/app/driver/page.tsx \
src/app/external/participant/page.tsx \
src/app/authority/government/page.tsx \
src/app/authority/law-enforcement/page.tsx \
src/app/authority/insurance/page.tsx \
src/app/simulation/page.tsx

# Create page.tsx for every route folder under app except api
find src/app -type d \
  ! -path "src/app/api*" \
  | while read -r dir; do
    case "$dir" in
      src/app|src/app/api) ;;
      *)
        [ -f "$dir/page.tsx" ] || cat > "$dir/page.tsx" <<'EOF'
export default function Page() {
  return <div>Page</div>;
}
EOF
        ;;
    esac
  done

# Create route.ts for api folders
find src/app/api -type d | while read -r dir; do
  [ "$dir" = "src/app/api" ] && continue
  [ -f "$dir/route.ts" ] || cat > "$dir/route.ts" <<'EOF'
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true });
}
EOF
done

# .gitkeep for non-route directories
for root in src/components src/globals src/design src/config src/analytics src/hooks src/store src/lib src/types src/storage src/engines public scripts docs supabase tests; do
  find "$root" -type d | while read -r dir; do
    [ -f "$dir/.gitkeep" ] || touch "$dir/.gitkeep"
  done
done

echo "Full scaffold complete."