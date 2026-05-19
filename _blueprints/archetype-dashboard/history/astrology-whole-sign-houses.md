# Astrology Whole Sign Houses

Date: 2026-05-18

## Summary

Birth Chart now renders a calculated whole sign house framework whenever Ascendant is available from exact time plus resolved birth place coordinates.

## Files

- `src/lib/archetype/calculateAstrology.ts`
- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`

## Notes

- Houses derive from the calculated Ascendant sign.
- House output is hidden when Ascendant cannot be calculated.
- The pending state now only covers aspect interpretation.

## Verification

- `npm run build`
