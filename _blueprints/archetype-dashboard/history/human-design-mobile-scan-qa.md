# Human Design Mobile Scan QA

Date: 2026-05-18

## Scope

Added mobile viewport regression coverage for the Human Design tab.

## Files Touched

- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`

## Behavior

- E2E now runs a 390px-wide Human Design mobile scan test.
- The test verifies MVP Boundary and MVP Foundation Snapshot remain visible.
- The test verifies Type / Strategy, Authority / Cue, and Profile / Lines remain visible.
- The test checks the page has no horizontal overflow and that snapshot cards stay within the viewport.

## Verification

- `npm run build`
- `npm run test:e2e`

## Next Increment

Archetype dashboard closeout readiness review.
