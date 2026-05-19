# Human Design Input Foundation

Date: 2026-05-18

## Summary

Human Design no longer displays static sample mechanics for entered profiles. The tab now renders a live input foundation from birth date, time, place, timezone, and an approximate design-side moment.

## Files

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `src/lib/archetype/humanDesignChart.ts` removed
- `tests/e2e/archetype-dashboard.spec.ts`

## Notes

- Birth moment and design moment are normalized through the selected timezone.
- Final Type, Authority, Centers, Gates, and Channels remain pending until the dedicated Human Design ephemeris layer is implemented.
- The e2e suite verifies the foundation renders and the old static sample mechanics are absent.

## Verification

- `npm run build`
- `npm run test:e2e`
