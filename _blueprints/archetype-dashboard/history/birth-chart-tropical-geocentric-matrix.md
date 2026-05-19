# Birth Chart Tropical Geocentric Matrix

Date: 2026-05-19

## Summary

Added a broad Birth Chart regression matrix to keep astrology placements aligned to tropical geocentric astrology across many routed birth profiles.

## Files

- `birthChartOverhaul.md`
- `src/components/archetype/AstrologyTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- `_blueprints/archetype-dashboard/history/birth-chart-tropical-geocentric-matrix.md`

## Notes

- Added visible wording for `Zodiac basis: tropical geocentric ecliptic longitudes`.
- Added a 20-route e2e matrix with a few similar Homewood profiles and many widely different global profiles.
- The matrix locks expected signs for Sun, Moon, Ascendant, House 1, Mercury, Venus, Mars, Jupiter, and Saturn.
- The matrix confirms whole-sign houses render as 12 cards for timed/place routes.
- The Homewood regression now explicitly verifies Moon in Scorpio.
- Did not update the live GitHub Pages link.
- Did not work on Human Design mechanics.

## Verification

- `npm run build`
- `npm run test:e2e`
