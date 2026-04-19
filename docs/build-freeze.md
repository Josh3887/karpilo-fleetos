# Build Freeze

## Frozen route expansion
Do not add new route folders/pages under these until core patterns are proven:
- src/app/authority
- src/app/external
- src/app/mobile/app/driver
- src/app/platform
- src/app/carrier/[tenantSlug]/admin

## Allowed work during freeze
- refine existing layouts
- wire config into existing pages
- stabilize AppShell behavior
- define types/contracts
- connect components to config
- remove duplication
- clean malformed files and backup artifacts

## Gold-standard slices to prove first
1. Carrier Control
2. Platform Control
3. Mobile Driver Dashboard
