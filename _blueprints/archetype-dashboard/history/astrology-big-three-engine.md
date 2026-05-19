# Astrology Big Three Engine

Date: 2026-05-18

## Summary

Birth Chart now calculates the Big Three layer from entered birth data instead of showing hardcoded sample content for every profile.

## Files

- `package.json`
- `package-lock.json`
- `src/lib/archetype/calculateAstrology.ts`
- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`

## Notes

- Sun and Moon signs are calculated with `astronomy-engine`.
- Local date/time is converted to UTC with `date-fns-tz` using the selected place timezone.
- Ascendant is calculated only when birth time and resolved place coordinates exist.
- Inner planets, houses, and aspects now show a pending state instead of sample content.

## Verification

- `npm run build`
