# Astrology Major Aspects

Date: 2026-05-18

## Summary

Birth Chart now calculates major aspect patterns between live placements.

## Files

- `src/lib/archetype/calculateAstrology.ts`
- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

## Notes

- Supported aspects: conjunction, opposition, square, trine, sextile.
- Aspects are ranked by tightest orb and capped to the strongest eight patterns.
- The e2e suite now expects the `Calculated Aspects` section instead of the old placeholder.

## Verification

- `npm run build`
- `npm run test:e2e`
