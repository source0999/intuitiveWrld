# Archetype Dashboard Manual Checks

## Baseline

1. Run `npm install` after dependency changes.
2. Run `npm run build`.
3. Run `npm run test:e2e`.
4. Run `npm run dev` and open the local URL for any visual checks.
5. Confirm the dashboard renders without console errors.

## Automated Frontend Checks

1. Run `npm run test:e2e`.
2. Confirm the blank dashboard smoke test passes.
3. Confirm variable Astrology placements pass for Homewood and Mexico City profiles.
4. Confirm Birth Chart metrics, integration text, and synthesis render.
5. Confirm Life Path changes between two dates.
6. Confirm Birth place search resolves wider city metadata.
7. Confirm Human Design foundations vary across multiple birth profiles.
8. Confirm Human Design mobile scan stays stacked without horizontal page overflow.

## Birth Data Flow

1. Enter name, birth date, birth time, and birth place.
2. Refresh the page.
3. Confirm a plain `/` URL starts blank.
4. Confirm an explicit `?birthDate=1999-05-28` URL preloads that date.
5. Confirm birth time can be left blank.
6. Confirm Shared Input and Daily Overview show the same birth date.
7. Open the Life Path tab and confirm a date produces a calculated number.
8. Type `home` in Birth place and confirm city suggestions appear.
9. Select `Homewood, Alabama, United States` and confirm the input shows `America/Chicago` plus coordinates.
10. Type `homewood, alabama` and confirm it still resolves to the same timezone/coordinates.
11. Refresh with `birthPlaceId=homewood-al-us` in the URL and confirm the place metadata is restored.
12. Type `springfield mo` and confirm a wider city database result appears.
13. Select a non-local city result and confirm the URL includes `birthPlaceLat`, `birthPlaceLng`, and `birthPlaceTimezone`.

## Static Reference Guard

1. Open `/` and confirm Birth Chart and Human Design show waiting states.
2. Enter a non-reference date such as `04/28/1999`.
3. Confirm Birth Chart shows calculated Sun/Moon and Ascendant if time/place are resolved.
4. Confirm Birth Chart shows `Next Chart Layer Pending` instead of the old sample chart sections.
5. Confirm Human Design shows live MVP foundation sections instead of the old static sample mechanics.
6. Open `?birthDate=1999-05-28`.
7. Confirm Human Design still uses entered birth data and does not reveal static sample mechanics.

## Astrology Engine

1. Enter a birth date only.
2. Confirm Birth Chart calculates Sun and Moon using an estimated noon/UTC basis.
3. Confirm Ascendant says `Waiting`.
4. Confirm internal Birth Chart tabs render: `Overview`, `Metrics`, `Core`, `Planets`, `Houses`, `Aspects`, and `Synthesis`.
5. Confirm `Overview` opens by default and explains how to read the chart.
6. Click Overview cards such as `Metrics` and `Synthesis` and confirm they open the matching internal sections.
7. Open `Metrics` and confirm `Chart Snapshot`, `Element Balance`, `Modality Balance`, `Polarity Balance`, and `Aspect Mix` render with bars.
8. Confirm dominant signatures render for element, modality, polarity, aspect type, and house emphasis.
9. Open `Core` and confirm `Big Three` cards include `Function`, `Gift`, `Growth edge`, and `Practice`.
10. Open `Planets` and confirm Mercury, Venus, Mars, Jupiter, and Saturn render in `Calculated Personal Planets` with richer interpretation fields.
11. Open `Houses` on a date-only chart and confirm the empty state explains houses require exact time plus resolved place.
12. Enter birth time and select a resolved birth place.
13. Confirm Ascendant calculates and the basis line shows the selected timezone.
14. Change the date and confirm the Big Three changes rather than reusing sample content.
15. Open `Houses` and confirm `Calculated Houses` renders when Ascendant is available.
16. Open `Aspects` and confirm `Calculated Aspects` renders with major aspect patterns.
17. Confirm aspect cards include `Core meaning`, `Gift`, `Growth edge`, `Integration`, and orb text.
18. Open `Synthesis` and confirm `Whole-Chart Synthesis` includes `One Sentence Chart Thesis`, `How You Process Life`, `Integration Path`, practices, and three reflection prompts.
19. Confirm a date-only chart keeps Ascendant and houses gated behind exact time and resolved place.
20. At mobile width near 390px, confirm the internal Birth Chart tabs wrap and do not cause horizontal page overflow.

## Optional Birth Time Disclaimers

1. Leave birth time blank.
2. Confirm Daily Overview shows a missing-time disclaimer.
3. Confirm Birth Chart shows a missing-time disclaimer.
4. Enter a birth time.
5. Confirm the disclaimer changes to a time-included confidence note.
6. Confirm Life Path messaging says birth time does not affect the number.

## Human Design Foundation

1. Enter birth date, birth time, and resolved birth place.
2. Open Human Design.
3. Confirm `Human Design Input Layer` renders.
4. Confirm birth moment and design moment use the selected timezone.
5. Confirm `MVP Foundation Snapshot` renders.
6. Confirm `Type / Strategy`, `Authority / Cue`, and `Profile / Lines` render.
7. Confirm the snapshot appears before deeper mechanics.
8. Confirm `MVP Gate Mapping` and `Gate Theme Seeds` render.
9. Confirm `MVP Center Mapping` and `Defined And Open Centers` render.
10. Confirm `MVP Channel Mapping` and `Channel Bridges` render.
11. Confirm the old static sample mechanics do not render.
12. Confirm `Next Design Layer Pending` explains final chart mechanics are waiting for the dedicated engine.
13. Run `npm run test:e2e` and confirm the Human Design variability test passes across multiple birth profiles.
14. Confirm `MVP Boundary` explains foundation is live and final mechanics are not.
15. Confirm the pending copy references exact planetary activations as the next engine pass.
16. Confirm `MVP Foundation Snapshot` groups Type, Authority, and Profile before deeper mechanics.

## Responsive Layout

1. Check desktop width near 1440px.
2. Check tablet width near 860px.
3. Check mobile width near 390px.
4. Confirm tabs, inputs, and panels do not overlap.
5. Run `npm run test:e2e` and confirm the mobile Human Design scan test passes.
