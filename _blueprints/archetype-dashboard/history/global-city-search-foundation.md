# Global City Search Foundation

Date: 2026-05-18

## Summary

Birth place search now uses a lazy-loaded city/timezone dataset so users can search beyond the small local suggestion list. Selected results resolve to the same `placeDetails` contract already used by the dashboard.

## Files

- `package.json`
- `package-lock.json`
- `src/lib/archetype/placeSuggestions.ts`
- `src/lib/archetype/useBirthData.ts`
- `src/components/archetype/BirthPlaceInput.tsx`
- `src/style.css`

## Notes

- The city dataset is code-split with `import('city-timezones')` so the main dashboard bundle does not carry the full city list on first load.
- Public Nominatim was not used for client-side autocomplete because its usage policy says not to implement that pattern against the public service.
- URL state now stores latitude, longitude, and timezone for selected non-local cities.

## Verification

- `npm run build`
