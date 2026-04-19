# Karpilo FleetOS Ownership Rules

## app
Route surfaces only:
- page.tsx
- layout.tsx
- loading.tsx
- error.tsx
- route.ts
No business logic, no large mock objects, no reusable UI definitions.

## components
Render layer only:
- reusable UI
- composed page sections
- visual shells
No source-of-truth business rules.

## config
Static law:
- navigation
- mode config
- presets
- module definitions
- constants

## lib
Execution/support logic:
- helpers
- validation
- adapters
- access logic
- route policy
- builders
- non-UI orchestration

## engines
Domain orchestration layer:
- cross-entity workflows
- domain services
- business process coordination
Not generic helpers.

## hooks
Consumer hooks only:
- UI/data consumption wrappers
- state composition
Should call into lib/engines, not replace them.

## types
Contracts only:
- DTOs
- shared interfaces
- enums
No behavior.

## database
Schema, migrations, RLS, seed, functions.

## workers
Background processing, queues, retries, schedulers.
