# Human Design MVP Authority Foundation

Date: 2026-05-18

## Scope

Added a provisional Human Design Authority foundation derived from the existing MVP center priority map.

## Files Touched

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`

## Behavior

- Human Design now renders `MVP Authority Foundation` and `Provisional Authority`.
- Authority follows the MVP center priority order: Emotional, Sacral, Splenic, Ego, Self-Projected, Environmental, Lunar.
- Decision cue, confidence, basis, and note render alongside the authority.
- The final pending state now correctly says Profile is waiting for the dedicated Human Design engine.

## Verification

- `npm run build`
- `npm run test:e2e`

## Next Increment

Human Design Profile Foundation.
