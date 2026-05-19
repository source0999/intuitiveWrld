# Shareable Dashboard And Birth Chart Section Links

Date: 2026-05-19

## Summary

Dashboard tabs and internal Birth Chart sections can now be represented in the URL, so GitHub Pages links can open directly to a specific Birth Chart section while preserving birth data.

## Files

- `birthChartOverhaul.md`
- `src/components/archetype/ArchetypeDashboardShell.tsx`
- `src/components/archetype/AstrologyTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- `_blueprints/archetype-dashboard/history/shareable-dashboard-birth-chart-section-links.md`

## Notes

- Added `dashboardTab` URL state for the outer dashboard tabs.
- Added `birthChartSection` URL state for internal Birth Chart sections.
- Added a visible `Section link` inside Birth Chart so users can copy or open the current internal section URL.
- Added a `Copy link` button with an accessible status message and visible-link fallback.
- Dashboard tab and Birth Chart section clicks now add browser history entries, so Back/Forward restores previous tabs and sections.
- Corrected astrology placement longitudes to use geocentric ecliptic positions, fixing the Homewood Moon regression from Sagittarius to Scorpio.
- Kept existing birth data params intact while navigating.
- Added e2e coverage for direct Birth Chart Aspects links and internal section URL updates.
- Preserved Birth Chart only feature scope, aside from the shared dashboard tab state needed for deep links.
- Did not work on Human Design mechanics.
- Did not add a chart wheel or external API.

## Verification

- `npm run build`
- `npm run test:e2e`
