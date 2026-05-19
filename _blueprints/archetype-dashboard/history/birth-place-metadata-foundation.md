# Birth Place Metadata Foundation

Date: 2026-05-18

## Summary

Birth place input now stores more than a free-text string. Suggested cities resolve to normalized city, region, country, latitude, longitude, and timezone metadata so future Astrology and Human Design engines have a stable input contract.

## Files

- `src/lib/archetype/birthData.ts`
- `src/lib/archetype/placeSuggestions.ts`
- `src/lib/archetype/useBirthData.ts`
- `src/components/archetype/BirthPlaceInput.tsx`
- `src/components/archetype/BirthDataForm.tsx`
- `src/components/archetype/DailyOverviewCard.tsx`
- `src/style.css`

## Notes

- Free-typed places remain unresolved until they match a known option or alias.
- `homewood, alabama` resolves to the Homewood option even without the full country label.
- URL state now includes `birthPlaceId` when the selected place is known.
- This is still a local deterministic selector, not an external map/geocoder.

## Verification

- `npm run build`
