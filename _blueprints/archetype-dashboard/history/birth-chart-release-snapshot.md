# Birth Chart Release Snapshot

Date: May 19, 2026

## Summary

Captured the current Birth Chart release state after the readability, internal navigation, tropical/geocentric accuracy, plain-language, interpretation-depth, scan-guide, and final copy trim passes.

## Release Surface

- `Start Here` explains how to read the chart and keeps technical calculation notes secondary.
- `Chart Pattern` explains element, movement, outward/inward flow, and relationship patterns with dominant-pattern guidance.
- `Core Self` reads Sun, Moon, and Ascendant as living functions.
- `Inner Drives` reads Mercury, Venus, Mars, Jupiter, and Saturn as inner functions.
- `Life Areas` reads Whole Sign houses as arenas when exact time and resolved place are available.
- `Inner Dynamics` reads aspects as relationships between chart drives.
- `Whole Reading` acts as the integrated destination section with a thesis, overview, growth path, gift, trap, relationship mirror, grounding cue, practice, final integration, and reflection prompts.
- Section links and `birthChartSection` URL state support direct navigation.
- Mobile scan remains stacked and non-overflowing.

## Files In Birth Chart Snapshot

- `src/components/archetype/AstrologyTab.tsx`
- `src/components/archetype/BirthChartMetrics.tsx`
- `src/components/archetype/BirthChartSynthesis.tsx`
- `src/lib/archetype/astrologyInterpretation.ts`
- `src/lib/archetype/calculateAstrology.ts`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`
- `birthChartOverhaul.md`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- Birth Chart history receipts in `_blueprints/archetype-dashboard/history/`

## Verification

- `npm run build` passed.
- `npm run test:e2e` passed with 18 tests.
- Manual smoke confirmed the Homewood timed chart still shows Moon in Scorpio.
- Manual smoke confirmed the Homewood Whole Reading headline renders `An Air chart...`.
- Manual smoke confirmed no horizontal overflow on desktop or around 390px mobile width.

## Scope Guard

- Birth Chart only.
- Did not work on Human Design.
- Did not work on Life Path.
- Did not add a chart wheel.
- Did not add an external API.
- Did not rewrite the calculation layer in this snapshot.

## Known Notes

- Vite still reports the existing large chunk warning during production build, but build completes.
- The worktree also contains unrelated Daily Alignment and Moon Phase work; those files are outside this Birth Chart release snapshot.
