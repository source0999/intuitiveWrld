# Astrology Inner Planets Engine

Date: 2026-05-18

## Summary

Birth Chart now calculates Mercury, Venus, Mars, Jupiter, and Saturn placements live from the same timezone-aware chart moment used by the Big Three.

## Files

- `src/lib/archetype/calculateAstrology.ts`
- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`
- `src/lib/archetype/astrologyChart.ts` removed

## Notes

- The old static inner planet list was removed.
- The pending state now only covers houses and aspects.
- Planet placements use `astronomy-engine` ecliptic longitude and the existing zodiac/sign-note layer.

## Verification

- `npm run build`
