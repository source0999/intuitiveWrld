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
4. Confirm the 20-route tropical geocentric Birth Chart matrix passes.
5. Confirm Birth Chart metrics, integration text, and synthesis render.
6. Confirm Life Path changes between two dates.
7. Confirm Birth place search resolves wider city metadata.
8. Confirm Human Design foundations vary across multiple birth profiles.
9. Confirm Human Design mobile scan stays stacked without horizontal page overflow.
10. Confirm Daily Overview Moon Phase, Daily Alignment, `dailyDate`, and mobile no-overflow checks pass.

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
14. Open a URL with `dashboardTab=astrology` and confirm the page lands on Birth Chart.
15. Open a URL with `dashboardTab=astrology&birthChartSection=aspects` and confirm Birth Chart opens directly to `Aspects`.
16. Switch Birth Chart internal tabs and confirm birth data query parameters remain in the URL.
17. Use browser Back/Forward after switching dashboard tabs and Birth Chart sections and confirm the UI follows the URL state.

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
4. Confirm internal Birth Chart tabs render with plain labels: `Start Here`, `Chart Pattern`, `Core Self`, `Inner Drives`, `Life Areas`, `Inner Dynamics`, and `Whole Reading`.
5. Confirm `Start Here` opens by default and explains how to read the chart in human, non-product language.
6. Confirm `Start Here` includes `How This Chart Was Calculated`.
7. Confirm the calculation card leads with plain language: `Western tropical zodiac` and `Earth-centered sky positions`.
8. Confirm the technical note is secondary and states tropical geocentric calculations, not sidereal/Vedic, with no external astrology API.
9. Confirm `Start Here` shows scan guide cards such as `Read in layers`, `Let details talk to each other`, and `End with practice`.
10. Click Start Here cards such as `Chart Pattern` and `Whole Reading` and confirm they open the matching internal sections.
11. Confirm internal section clicks update `birthChartSection` in the URL.
12. Confirm each Birth Chart section shows a visible `Section link` for opening the current section URL.
13. Click `Copy link` and confirm the visible status updates or the section link remains available as the fallback.
14. Use browser Back after opening a Birth Chart section and confirm the previous internal section restores.
15. Open `Chart Pattern` and confirm `Your Chart Pattern`, `Element Pattern`, `How Your Energy Moves`, `Outward and Inward Flow`, and `Relationship Patterns` render with bars.
16. Confirm Chart Pattern scan cards include `Notice repetition`, `Read bars as context`, and `Use the dominant pattern`.
17. Confirm Chart Pattern explains why the highest pattern matters and says the highest pattern is not better than the others.
18. Confirm dominant meaning cards render for `Dominant Element`, `Dominant Movement`, `Dominant Flow`, and `Dominant Relationship Pattern`.
19. Confirm each element, movement, flow, and relationship pattern card includes explanatory copy, not only percentages.
20. Open `Core Self` and confirm guide cards include `Compare the anchors`, `Watch the gap`, and `Keep it alive`.
21. Confirm `Big Three` cards include `Meaning`, `Gift`, `Watch for`, and `Practice`.
22. Confirm Sun, Moon, and Ascendant cards use body-specific meaning, not the generic `This placement can describe` template.
23. Open `Inner Drives` and confirm guide cards include `Read each drive as a function`, `Look for imbalance`, and `Bring it into behavior`.
24. Confirm Mercury, Venus, Mars, Jupiter, and Saturn render in `Planetary Drives` with body-specific interpretation fields.
25. Confirm Mercury references how the mind gathers signals, Venus references values and bonding, Mars references action and boundaries, Jupiter references growth and meaning, and Saturn references maturity and limits.
26. Open `Life Areas` on a date-only chart and confirm the empty state explains houses require exact time plus resolved place.
27. Enter birth time and select a resolved birth place.
28. Confirm Ascendant calculates and the basis line shows the selected timezone.
29. Confirm the Homewood timed test profile shows Moon in Scorpio.
30. Change the date and confirm the Big Three changes rather than reusing sample content.
31. Open `Life Areas` and confirm guide cards include `Read houses as arenas`, `Use the sign as the style`, and `Stay honest about timing`.
32. Confirm `Whole Sign Life Areas` renders when Ascendant is available.
33. Confirm each life area card includes `Life area`, `Why it matters`, and `Practice question`.
34. Confirm the 12 life area cards explain arenas like identity, resources, learning, home, creativity, work, relationship, intimacy, meaning, calling, community, and solitude.
35. Open `Inner Dynamics` and confirm guide cards include `Read the conversation`, `Find the skill`, and `Use relationships as feedback`.
36. Confirm `Major Inner Dynamics` renders with major aspect patterns.
37. Confirm each aspect card shows both chart drives in the relationship, such as Sun identity and Moon emotional needs.
38. Confirm aspect cards include `Core meaning`, `Why it matters`, `Gift`, `Growth edge`, `Integration`, and orb text.
39. Confirm aspect cards explain the aspect as a relationship between drives, not a fate statement.
40. Open `Whole Reading` and confirm guide cards include `Gather the whole pattern`, `Look for the hinge`, and `Leave with one practice`.
41. Confirm `Whole Chart Reading` includes `Your Chart Thesis`, `Full Chart Overview`, `Self-Actualization Path`, `The Gift`, `The Trap`, `Inner Tension`, `Relationship Mirror`, `Final Integration`, and three reflection questions.
42. Confirm the Whole Reading avoids destiny, manifestation, and spiritual ranking language.
43. Confirm the Whole Reading frames growth as integration, embodied choice, honest relationship, and values-based action.
44. Confirm a date-only chart keeps Ascendant and houses gated behind exact time and resolved place.
45. At mobile width near 390px, confirm the internal Birth Chart tabs and scan guide cards stack without horizontal page overflow.

## Birth Chart Tropical Matrix

1. Run `npm run test:e2e`.
2. Confirm `birth chart tropical geocentric placement matrix stays tuned across 20 routes` passes.
3. Confirm the matrix includes similar Homewood profiles plus widely different dates, time zones, and hemispheres.
4. Confirm each route checks tropical/geocentric Sun, Moon, Ascendant, House 1, Mercury, Venus, Mars, Jupiter, and Saturn signs.
5. Confirm each timed/place route shows `Zodiac basis: tropical geocentric ecliptic longitudes`.
6. Confirm each timed/place route renders 12 whole-sign house cards.

## Optional Birth Time Disclaimers

1. Leave birth time blank.
2. Confirm Daily Overview shows a missing-time disclaimer.
3. Confirm Birth Chart shows a missing-time disclaimer.
4. Enter a birth time.
5. Confirm the disclaimer changes to a time-included confidence note.
6. Confirm Life Path messaging says birth time does not affect the number.

## Daily Overview Sky

1. Open `/` and confirm `Current Moon Phase` renders on the Daily Overview.
2. Confirm the Moon Phase widget shows a phase name, illuminated percentage, motion label, summary, and action cue.
3. Confirm `Daily Alignment` renders beside or below the Moon Phase widget.
4. Confirm Daily Alignment includes `Today's Tone`, `Main Alignment`, `Moon Phase`, and `Your Choice Point`.
5. Confirm Daily Alignment copy frames the sky as context and includes `choose your response`.
6. Open `/?dailyDate=2026-05-19` and confirm the route renders `Waxing Crescent`.
7. Confirm the `dailyDate` route remains stable on refresh.
8. Confirm `dailyDate` does not replace `birthDate` by opening a URL with both `birthDate=1999-05-28` and `dailyDate=2026-05-19`.
9. Confirm the `dailyDate` override uses the browser-local date/time basis; Playwright pins `America/New_York` for deterministic automated checks.
10. At mobile width near 390px, confirm the Moon Phase widget, Daily Alignment preview, and page layout do not overflow horizontally.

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

## Demo Design Port Visual QA

1. Run `npm run build`.
2. Run `npm run test:e2e` and confirm the responsive design matrix passes.
3. Confirm the app still uses dashboard tabs and does not add demo routes.
4. Confirm `PresentationCarousel`, guided overlays, and modal journeys are not present in the main app.
5. Open Daily Overview and confirm Moon Phase, Daily Alignment, birth data signals, and `dailyDate=2026-05-19` still render from live app logic.
6. Open Birth Chart and confirm `Start Here`, `Chart Pattern`, `Core Self`, `Inner Drives`, `Life Areas`, `Inner Dynamics`, and `Whole Reading` still use `birthChartSection` URL state.
7. Open Human Design and confirm `MVP Boundary` remains visible and the tab does not claim final BodyGraph mechanics.
8. Open Life Path and confirm changing birth date updates the Life Path number.
9. Check 360px, 375px, 390px, 414px, 430px, 768px, 1024px, and 1440px.
10. Confirm no horizontal overflow, no right-edge layout bleed, no clipped cards, and comfortable visible input/button targets.
11. Confirm the visual tone is warm cream/stone with deep teal and amber accents, without replacing real calculations with demo static data.
