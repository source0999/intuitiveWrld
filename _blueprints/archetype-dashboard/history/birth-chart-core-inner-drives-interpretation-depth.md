# Birth Chart Core Self And Inner Drives Interpretation Depth

Date: May 19, 2026

## Summary

Deepened the Core Self and Inner Drives cards so each placement reads through the actual chart body instead of using one generic placement template.

## Files Changed

- `src/components/archetype/AstrologyTab.tsx`
- `src/lib/archetype/astrologyInterpretation.ts`
- `tests/e2e/archetype-dashboard.spec.ts`
- `birthChartOverhaul.md`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- `_blueprints/archetype-dashboard/history/birth-chart-core-inner-drives-interpretation-depth.md`

## Notes

- Added body-specific interpretation frames for Sun, Moon, Ascendant, Mercury, Venus, Mars, Jupiter, and Saturn.
- Reworked placement interpretation so the sign modifies the body function.
- Renamed card labels from `Function` to `Meaning`.
- Renamed placement-card `Growth edge` labels to `Watch for`.
- Preserved deterministic copy generation.

## Scope Guard

- Birth Chart only.
- Did not work on Human Design.
- Did not work on Life Path.
- Did not add a chart wheel.
- Did not add an external API.
- Did not rewrite calculation logic.

## Verification

- `npm run build`
- `npm run test:e2e`
- Manual browser check for Core Self and Inner Drives card depth.
