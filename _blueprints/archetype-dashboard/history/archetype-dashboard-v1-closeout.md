# Archetype Dashboard V1 Closeout

Date: 2026-05-18

## Status

Closeout ready.

## Completed Surface

- Vite React TypeScript dashboard shell at the app root.
- Shared birth-data input with optional birth time.
- URL-backed birth date, birth time, and birth place state.
- Local and lazy global birth-place search with timezone and coordinates.
- Daily Overview with shared accuracy disclaimer.
- Live Astrology Sun, Moon, Ascendant, inner planets, whole sign houses, and major aspects.
- Life Path calculation and profile interpretation from birth date.
- Human Design MVP foundation from entered birth data: input layer, Type, Authority, Profile, gate seeds, center map, channel bridges, and final-engine boundary copy.
- Playwright frontend checks for blank state, variable Astrology, Life Path changes, birth-place metadata, Human Design foundations, Human Design variability, and mobile scan behavior.

## Accuracy Boundaries

- Life Path is date-only.
- Astrology uses live astronomy calculations for MVP placements, but advanced interpretation remains psychological and non-deterministic.
- Human Design is an MVP seed foundation, not a final Human Design ephemeris engine.
- Final Human Design mechanics should replace seed-based gates with exact planetary activations in the next backend/engine pass.

## Manual Verification

- `npm run build`
- `npm run test:e2e`

## Known Non-Blocking Note

- Vite reports the lazy `city-timezones` chunk as larger than 500 kB after minification. This is accepted for V1 because the dependency is dynamically loaded for birth-place search.

## Next Recommended Phase

Human Design final engine research and implementation plan.
