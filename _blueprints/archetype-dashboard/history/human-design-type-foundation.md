# Human Design MVP Type Foundation

Date: 2026-05-18

## Scope

Added a provisional Human Design Type foundation derived from the existing MVP center and channel map.

## Files Touched

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`

## Behavior

- Human Design now renders `MVP Type Foundation` and `Provisional Type`.
- Type is derived from Sacral definition, complete motor-to-Throat bridges, and center openness.
- Strategy, confidence, basis, and a caution note render with the Type.
- The final pending state now correctly says Authority and profile are waiting for the dedicated Human Design engine.

## Verification

- `npm run build`
- `npm run test:e2e`

## Next Increment

Human Design Authority Foundation.
