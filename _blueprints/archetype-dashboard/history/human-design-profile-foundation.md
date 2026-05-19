# Human Design MVP Profile Foundation

Date: 2026-05-18

## Scope

Added a provisional Human Design Profile foundation derived from the existing birth/design gate seed lines.

## Files Touched

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`

## Behavior

- Human Design now renders `MVP Profile Foundation` and `Provisional Profile`.
- Profile is represented as first Birth-side line / first Design-side line from the MVP gate seeds.
- Conscious line, unconscious line, confidence, basis, and note render with the profile.
- The final pending state now correctly says final chart mechanics are waiting for the dedicated Human Design engine.

## Verification

- `npm run build`
- `npm run test:e2e`

## Next Increment

Human Design variable profile QA across multiple birth profiles.
