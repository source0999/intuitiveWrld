---
feature: archetype-dashboard
status: planned
phase: "daily-alignment-moon-phase"
increment: "0.1"
owner: Britton
source_plan: dailyOverview.md
code_paths:
  - _blueprints/archetype-dashboard/current/daily-alignment-moon-phase-master-plan.md
manual_checks:
  - Confirm this plan exists.
  - Confirm implementation has not started.
  - Confirm app source files are unchanged by this planning increment.
---

# Daily Alignment And Moon Phase Master Plan

## Placement Choice

This plan lives at `_blueprints/archetype-dashboard/current/daily-alignment-moon-phase-master-plan.md` because `_blueprints/INDEX.md` defines `archetype-dashboard/current/` as the home for active implementation notes. The requested root-level `dailyAlignmentMoonPhaseMasterPlan.md` would work, but the blueprint folder is more consistent with the existing repo structure. The index is intentionally not edited in this increment because it already has unrelated worktree changes.

## Current Repo Baseline

- Daily Overview already exists as the first dashboard surface.
- Birth Chart already calculates live tropical geocentric placements with `astronomy-engine`.
- Shared birth data and URL state already exist through the dashboard flow.
- Playwright e2e tests exist at `tests/e2e/archetype-dashboard.spec.ts`.
- Current app tabs include Daily Overview, Birth Chart, Human Design, and Life Path.
- The app already favors plain-language, psychologically useful, non-deterministic interpretation.

## Product Direction

Daily Alignment is not a horoscope feed. It is a self-mastery daily report.

The experience should show current sky patterns, the current Moon phase, and practical self-actualization cues. The tone should help the user feel informed, grounded, spiritually connected, and personally responsible.

Core principle: the sky describes symbolic weather. It does not decide the user's fate. The user chooses how to respond.

Preferred phrasing:

- "This may highlight..."
- "Today's invitation is..."
- "A grounded way to work with this is..."
- "Notice the pattern, then choose your response."

Avoid deterministic phrasing such as "this will happen to you."

## Scope Guard

In scope for the first implementation:

- A live Moon Phase widget on the Daily Overview dashboard.
- A basic daily alignment synopsis on Daily Overview.
- Local deterministic calculations.
- Plain-language interpretation.
- A stable test date override for automated tests.

Out of scope for the first implementation:

- Full Moon Phase page.
- Full Daily Alignment deep tab.
- AI-generated daily reports.
- External astrology API.
- Push notifications.
- User accounts.
- Saved daily history.
- Ritual library.
- Transit chart wheel.
- Paid API integration.

## Phase 0: Planning And Repo Alignment

### Increment 0.1: Create master plan document

Goal:
Create the daily alignment and moon phase master plan.

Files likely touched:

- `_blueprints/archetype-dashboard/current/daily-alignment-moon-phase-master-plan.md`
- `_blueprints/INDEX.md`, only if repo conventions require indexing the new plan

Implementation notes:

- Planning only.
- No app source code changes.
- Use the existing blueprint style.
- Include phase and increment structure.
- Include manual checks and permission gates.

Manual checks:

- Confirm the plan file exists.
- Confirm it includes all phases and increments.
- Confirm no source files were changed.
- Confirm git diff is docs-only for this task.

Expected output:

- A complete master plan document for Daily Alignment and Moon Phase Widget.

Debug path:

- If blueprint location is unclear, inspect `_blueprints/INDEX.md` and existing archetype-dashboard docs.
- Choose the least disruptive location and explain why.

Rollback:

- Delete the new plan file or revert only the docs changes.

Permission gate:

- Stop after this increment and ask Britton before implementing Phase 1.

## Phase 1: Moon Phase Calculation Foundation

### Increment 1.1: Inspect existing astrology helpers

Goal:
Identify reusable helpers inside `calculateAstrology.ts` before creating new moon logic.

Files likely touched:

- No code changes required unless documenting findings in the plan closeout.

Implementation notes:

- Look for existing date normalization, timezone handling, zodiac helpers, aspect helpers, and `astronomy-engine` import patterns.
- Do not duplicate large helper logic if it can be extracted safely later.
- Do not refactor `calculateAstrology.ts` yet unless explicitly approved.

Manual checks:

- Confirm how current Birth Chart creates a calculation `Date`.
- Confirm how missing birth time is handled.
- Confirm `astronomy-engine` import style.

Expected output:

- A short notes section in the closeout explaining what can be reused.

Inspection notes:

- `calculateAstrology.ts` already imports `Body`, `Ecliptic`, `EclipticGeoMoon`, `GeoVector`, and `SunPosition` from `astronomy-engine`.
- The installed `astronomy-engine` version exports `MoonPhase(date)`, `Illumination(body, date)`, `SearchMoonPhase`, `SearchMoonQuarter`, and `NextMoonQuarter`.
- `MoonPhase(date)` returns the Moon-Sun geocentric ecliptic longitude difference in degrees: `0` is New Moon, `90` is First Quarter, `180` is Full Moon, and `270` is Third Quarter.
- `Illumination(Body.Moon, date).phase_fraction` can provide illuminated fraction directly, so the first utility does not need to invent its own illumination formula unless this API proves unsuitable in build.
- Existing private helpers worth mirroring or extracting later are `normalizeDegrees`, `degreeWithinSign`, `getAngularDistance`, and the major-aspect matching pattern.
- Existing date behavior for birth-based calculations is: use entered birth time, fall back to `12:00`, use resolved place timezone, fall back to `UTC`, then call `fromZonedTime`.
- The daily Moon Phase feature does not need birth data or birth timezone in the first pass. It can accept an optional `Date`, default to `new Date()`, and later receive a `dailyDate` URL override from the UI.
- `useBirthData.ts` owns birth URL params and uses `window.history.replaceState`. A future `dailyDate` helper should avoid interfering with `birthDate`, `birthTime`, `birthPlace`, `dashboardTab`, and `birthChartSection`.
- Current e2e coverage is Playwright-only; there is no separate unit-test script in `package.json`.

Debug path:

- If helper extraction is risky, plan a separate increment for helper extraction instead of doing it inside moon phase work.

Rollback:

- Docs-only, no rollback needed beyond reverting notes.

Permission gate:

- Ask before touching calculation code.

### Increment 1.2: Add moon phase calculation utility

Goal:
Create a standalone local moon phase utility.

Files likely touched:

- `src/lib/archetype/calculateMoonPhase.ts`

Implementation notes:

- Use `astronomy-engine` locally.
- Prefer the library `MoonPhase` function if available in the installed version.
- Return a typed object:

```ts
type MoonPhaseName =
  | 'New Moon'
  | 'Waxing Crescent'
  | 'First Quarter'
  | 'Waxing Gibbous'
  | 'Full Moon'
  | 'Waning Gibbous'
  | 'Third Quarter'
  | 'Waning Crescent'

type MoonPhaseCalculation = {
  date: Date
  phaseAngle: number
  illuminationPercent: number
  phaseName: MoonPhaseName
  direction: 'waxing' | 'waning' | 'turning'
  visualKey: string
  summary: string
  selfActualizationCue: string
}
```

- Keep interpretation short and plain.
- Avoid mystical overclaiming.
- Make the calculation deterministic.
- Accept an optional `Date` input so tests can use fixed dates.
- If exact illumination is not directly available from `astronomy-engine`, derive a reasonable illumination estimate from phase angle and document the formula in comments.

Manual checks:

- Run `npm run build`.
- Create a quick local test route or temporary console check only if needed, then remove temporary code.
- Confirm each phase bucket is reachable from known phase angles.

Expected output:

- A typed moon phase utility that can be imported by UI components.

Implementation notes after completion:

- Added `src/lib/archetype/calculateMoonPhase.ts`.
- Uses `MoonPhase(date)` for the lunar phase angle and `Illumination(Body.Moon, date).phase_fraction` for illuminated percentage.
- Exports `MoonPhaseName`, `MoonPhaseDirection`, `MoonPhaseCalculation`, `getMoonPhaseName`, `getMoonPhaseDirection`, `getMoonPhaseVisualKey`, and `calculateMoonPhase`.
- Buckets phases into eight standard names centered on New, First Quarter, Full, and Third Quarter.
- Keeps interpretation deterministic with short `summary` and `selfActualizationCue` fields.
- Accepts an optional `Date`, defaults to `new Date()`, copies the date defensively, and throws a `RangeError` for invalid dates.
- `npm run build` passes.

Debug path:

- If the installed `astronomy-engine` API differs from docs, inspect `node_modules` type definitions or package exports.
- If `MoonPhase` is unavailable, calculate Sun/Moon ecliptic longitude difference using existing `astronomy-engine` functions already used in `calculateAstrology.ts`.

Rollback:

- Remove `src/lib/archetype/calculateMoonPhase.ts`.

Permission gate:

- Ask before adding UI.

### Increment 1.3: Add unit-style coverage or e2e stable coverage for moon phase buckets

Goal:
Prevent the moon phase utility from drifting.

Files likely touched:

- `tests/e2e/archetype-dashboard.spec.ts`, or a new test file if the repo supports unit tests.
- `package.json` only if a test script already exists and needs no new dependency.

Implementation notes:

- Do not add heavy new test tooling unless necessary.
- Prefer Playwright coverage if that is the repo standard.
- Use fixed dates or direct calculation dates.
- Test at least phase title, illumination percent, and a visual label or graphic hook.

Manual checks:

- Run `npm run build`.
- Run `npm run test:e2e`.

Expected output:

- A stable test around moon phase display or calculation.

Implementation notes after completion:

- Added Playwright-based utility coverage in `tests/e2e/archetype-dashboard.spec.ts` because this repo does not currently have a separate unit-test script.
- Added controlled angle bucket coverage for all eight phase names plus the `360` degree wraparound case.
- Covered direction mapping for waxing, waning, and turning points.
- Covered `visualKey` generation for all standard phase labels.
- Added fixed-date calculation checks for a known Full Moon and New Moon window in May 2026.
- Focused check passed with `npx playwright test -g "moon phase utility"`.
- `npm run build` passes.
- `npm run test:e2e` passes.

Debug path:

- If true astronomical date expectations are too brittle, test the mapping helper with controlled phase angles instead of real dates.

Rollback:

- Revert the test additions.

Permission gate:

- Ask before dashboard UI implementation.

## Phase 2: Live Moon Phase Dashboard Widget

### Increment 2.1: Build MoonPhaseWidget component

Goal:
Create the desktop widget component without changing layout too much.

Files likely touched:

- `src/components/archetype/MoonPhaseWidget.tsx`
- `src/style.css`

Implementation notes:

- Component props should accept a `MoonPhaseCalculation` object, or accept a date and calculate internally if that keeps `DailyOverviewCard` cleaner.
- Show moon visual, phase title, illumination percent, waxing or waning direction, one short meaning, and one self-actualization cue.
- Use an inline SVG or CSS moon disc for the visual.
- Do not depend on external image assets for the first pass.
- Add an accessible `aria-label` that includes the phase title and illumination percent.
- Desktop focus first, while still avoiding horizontal overflow on mobile.

Suggested display copy:

- Title: `Current Moon Phase`
- Body examples: `Waxing Crescent`, `34% illuminated`, `Build gently. Choose one small action that proves your intention is real.`

Manual checks:

- Run `npm run build`.
- Open dashboard.
- Confirm widget renders.
- Confirm moon visual appears.
- Confirm phase title appears.
- Confirm illumination percent appears.
- Confirm copy is readable on desktop.
- Quick mobile width check for no horizontal overflow.

Expected output:

- A reusable `MoonPhaseWidget` component.

Implementation notes after completion:

- Added `src/components/archetype/MoonPhaseWidget.tsx`.
- Component accepts a `MoonPhaseCalculation` object and does not calculate internally.
- Shows a CSS moon visual, phase title, illumination percent, direction, summary, and self-actualization cue.
- The moon visual uses `role="img"` with an `aria-label` containing the phase title and illumination percent.
- Added responsive widget styles in `src/style.css`, including stable visual dimensions and mobile stacking.
- The component is not wired into `DailyOverviewCard` yet.
- `npm run build` passes.

Debug path:

- If SVG masking becomes too complex, use simple CSS classes per phase first.
- If exact shape is visually imperfect, prioritize title, percent, and no layout break.

Rollback:

- Remove `MoonPhaseWidget` and related CSS.

Permission gate:

- Ask before wiring into `DailyOverviewCard`.

### Increment 2.2: Wire MoonPhaseWidget into DailyOverviewCard

Goal:
Display the live moon phase widget on the Daily Overview dashboard.

Files likely touched:

- `src/components/archetype/DailyOverviewCard.tsx`
- `src/components/archetype/MoonPhaseWidget.tsx`
- `src/lib/archetype/calculateMoonPhase.ts`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Place the widget where it feels like a "today" signal.
- Do not clutter the existing Life Path and birth data tiles.
- The widget should work even when no birth data is entered because moon phase is current-day global context.
- The widget may use the user's local current date by default.
- Prefer `dailyDate=YYYY-MM-DD` as a stable URL override because future Daily Alignment reports will also need stable dates.
- Keep `birthDate`, `birthTime`, and `birthPlace` URL params untouched.

Manual checks:

- Open plain root URL and confirm widget appears before birth data is entered.
- Enter birth date and confirm widget still appears.
- Refresh and confirm no crash.
- Run `npm run build`.
- Run `npm run test:e2e`.

Expected output:

- Daily Overview has a working Current Moon Phase widget.

Implementation notes after completion:

- Wired `MoonPhaseWidget` into `src/components/archetype/DailyOverviewCard.tsx`.
- `DailyOverviewCard` calculates the current moon phase once on mount with `calculateMoonPhase()` and passes the result as a prop.
- The widget appears before the existing Life Path and birth data signal grid.
- The widget renders with or without birth data because it does not depend on the shared birth profile.
- The moon visual was revised from rectangular clipping to an angle-driven circular shadow so low-illumination waxing crescents render as thin curved slivers instead of half-moon slices.
- Added e2e coverage for blank dashboard rendering, birth-data rendering, aria label/illumination text, and mobile no-overflow.
- Tightened one existing Birth Chart text assertion to avoid a Playwright strict-mode duplicate text failure.
- `dailyDate` URL override remains planned for Phase 5.1 and was not added in this increment.
- `npm run build` passes.
- `npm run test:e2e` passes.
- A local dev server is available at `http://127.0.0.1:5174/`; the in-app browser plugin blocked both `127.0.0.1` and `localhost` navigation with `net::ERR_BLOCKED_BY_CLIENT`, so visual verification was covered by Playwright e2e instead.

Debug path:

- If `dailyDate` URL handling gets messy, isolate it in a helper and keep birth data URL state untouched.

Rollback:

- Remove widget wiring from `DailyOverviewCard`.
- Keep `calculateMoonPhase` if it is clean and tested, unless asked to fully revert.

Permission gate:

- Ask before adding daily planetary synopsis.

## Phase 3: Daily Alignment Calculation And Summary Foundation

### Increment 3.1: Add daily alignment calculation utility

Goal:
Create a calculation layer for current planetary alignment without adding the full deep tab yet.

Files likely touched:

- `src/lib/archetype/calculateDailyAlignment.ts`
- `src/lib/archetype/calculateMoonPhase.ts`, only if shared date helpers are needed
- `src/lib/archetype/calculateAstrology.ts`, only if safe helper extraction is approved

Implementation notes:

- Calculate current transiting positions for Sun, Moon, Mercury, Venus, Mars, Jupiter, and Saturn.
- Include signs and longitudes.
- Include major current sky aspects: conjunction, opposition, square, trine, and sextile.
- Rank by tightest orb.
- Cap the overview to the strongest one to three patterns.
- Include moon phase from `calculateMoonPhase`.
- Accept optional date override for tests.

Return shape example:

```ts
type DailyAlignmentCalculation = {
  date: Date
  moonPhase: MoonPhaseCalculation
  transits: DailyTransitPlacement[]
  strongestAspects: DailyTransitAspect[]
  strongestTheme: string
  energyTone: string
  agencyCue: string
}
```

Manual checks:

- Run `npm run build`.
- Confirm the utility compiles.
- Confirm no UI changes yet unless approved.

Expected output:

- Daily alignment calculation foundation exists.

Implementation notes after completion:

- Added `src/lib/archetype/calculateDailyAlignment.ts`.
- Calculates current transiting positions for Sun, Moon, Mercury, Venus, Mars, Jupiter, and Saturn.
- Uses the same local `astronomy-engine` pattern as Birth Chart: `SunPosition` for Sun, `EclipticGeoMoon` for Moon, and geocentric `GeoVector` plus `Ecliptic` for planets.
- Includes tropical zodiac sign, normalized longitude, and degree within sign for each transit.
- Calculates major current-sky aspects for conjunction, opposition, square, trine, and sextile.
- Sorts aspects by tightest orb and caps `strongestAspects` to the top three.
- Includes `calculateMoonPhase(date)` in the returned `moonPhase`.
- Accepts an optional `Date`, defaults to `new Date()`, copies the date defensively, and throws a `RangeError` for invalid dates.
- Returns basic structural fields for `strongestTheme`, `energyTone`, and `agencyCue` without adding the fuller interpretation layer planned for Phase 3.2.
- No UI wiring was added.
- `npm run build` passes.

Debug path:

- If Mercury or other planets have API issues, follow existing `calculateAstrology` body calculation patterns.
- Keep the first version simple and local.

Rollback:

- Remove `calculateDailyAlignment.ts`.

Permission gate:

- Ask before adding interpretation copy.

### Increment 3.2: Add deterministic daily alignment interpretation

Goal:
Create plain-language interpretation for daily sky patterns.

Files likely touched:

- `src/lib/archetype/dailyAlignmentInterpretation.ts`
- `src/lib/archetype/calculateDailyAlignment.ts`

Implementation notes:

- No AI-generated copy in runtime.
- Use deterministic templates and mapping tables.
- Tone should be warm, clear, grounded, and easy to understand.
- Avoid dashboard labels such as `Transit Metrics`, `Engine Output`, `Synthesis Layer`, and `Deterministic Calculation Result`.
- Prefer labels such as `Today's Tone`, `What The Sky Is Highlighting`, `How To Work With It`, and `Your Choice Point`.
- Never say a planet causes behavior.
- Never say the user must do something because of the sky.
- Always include a choice-based cue.
- Use `may`, `can`, `invites`, `highlights`, and `practice`.

Manual checks:

- Run `npm run build`.
- Read generated copy for at least three fixed dates.
- Confirm copy feels digestible and not too technical.

Expected output:

- Daily alignment interpretation functions exist and can feed the overview.

Implementation notes after completion:

- Added `src/lib/archetype/dailyAlignmentInterpretation.ts`.
- Added deterministic interpretation for the strongest daily aspect plus moon phase context.
- Interpretation copy uses grounded, non-deterministic phrasing such as `may highlight`, `invitation`, and `choose your response`.
- The copy links planetary body themes and aspect types without saying planets cause behavior.
- Updated `calculateDailyAlignment.ts` to use `buildDailyAlignmentInterpretation` while keeping the existing return shape.
- Added fixed-date Playwright utility coverage for daily alignment transits, strongest-aspect cap, moon phase presence, and language guardrails.
- Updated one existing Birth Chart test label from `Function` to `Meaning` to match the current visible UI copy.
- No dashboard UI wiring was added.
- `npm run build` passes.
- `npm run test:e2e` passes.

Debug path:

- If copy is repetitive, add a small mapping by aspect type, planet pair, and moon phase.
- Keep variety deterministic.

Rollback:

- Remove `dailyAlignmentInterpretation.ts` and related imports.

Permission gate:

- Ask before showing daily alignment on the dashboard.

## Phase 4: Daily Overview Alignment Synopsis

### Increment 4.1: Add compact Daily Alignment preview to Daily Overview

Goal:
Show a short daily planetary synopsis on the dashboard, next to or below the moon widget.

Files likely touched:

- `src/components/archetype/DailyOverviewCard.tsx`
- `src/lib/archetype/calculateDailyAlignment.ts`
- `src/lib/archetype/dailyAlignmentInterpretation.ts`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Keep this compact.
- The Daily Overview should not become a giant report.
- Suggested sections: `Today's Tone`, `Main Alignment`, `Moon Phase`, and `Your Choice Point`.
- Mention the full Daily Alignment page is planned later only if it does not create a dead button.
- Do not add the full tab yet unless Phase 5 is approved.
- Keep dashboard language plain and self-actualization based.

Example copy style:

> Today may highlight the tension between planning and emotional response. The move is not to suppress either one. Pause, name what is true, then choose one practical next step.

Manual checks:

- Open dashboard with no birth data.
- Confirm Daily Alignment preview appears.
- Confirm it does not pretend to be personalized without birth data.
- Enter birth date, time, and place.
- Confirm preview still renders.
- Run `npm run build`.
- Run `npm run test:e2e`.

Expected output:

- Dashboard has a live Moon Phase widget, current phase title and visual, basic daily planetary synopsis, and self-actualization cue.

Implementation notes after completion:

- Added `src/components/archetype/DailyAlignmentPreview.tsx`.
- Updated `DailyOverviewCard` to call `calculateDailyAlignment()` once and feed both `MoonPhaseWidget` and `DailyAlignmentPreview` from the same daily calculation.
- The preview appears below the Moon Phase widget and before the existing Life Path and birth data tiles.
- The preview includes `Today's Tone`, `Main Alignment`, `Moon Phase`, and `Your Choice Point`.
- Copy explicitly says `Current sky context, not a personal prediction.`
- The preview works with no birth data and does not claim personalization from the birth profile.
- Added compact responsive styles in `src/style.css`.
- Added e2e coverage for blank dashboard rendering, birth-data rendering, choice cue text, and mobile no-overflow.
- `npm run build` passes.
- `npm run test:e2e` passes.
- Browser smoke check at `http://127.0.0.1:5174/` confirmed Daily Alignment, Today's Tone, and no horizontal overflow.

Debug path:

- If `DailyOverviewCard` gets too large, extract `DailyAlignmentPreview.tsx`.
- If layout becomes crowded, move older signal tiles lower rather than removing them.

Rollback:

- Remove Daily Alignment preview wiring.
- Keep `MoonPhaseWidget` if it is stable.

Permission gate:

- Ask before adding a new tab or deeper page.

### Increment 4.2: Desktop polish pass for dashboard widget layout

Goal:
Make the Moon Phase and Daily Alignment preview feel intentional on desktop.

Files likely touched:

- `src/style.css`
- `src/components/archetype/DailyOverviewCard.tsx`
- `src/components/archetype/MoonPhaseWidget.tsx`

Implementation notes:

- Focus on desktop dashboard.
- Use a clean card layout.
- Make moon visual feel special without overbuilding.
- Keep text scannable.
- Avoid huge blocks of copy.
- Preserve mobile no-overflow.

Manual checks:

- Desktop width around 1440px.
- Tablet width around 860px.
- Mobile width around 390px.
- Confirm no horizontal overflow.
- Confirm visual hierarchy: phase image, phase title, today's tone, then choice cue.

Expected output:

- Dashboard widget feels polished enough for first release.

Implementation notes after completion:

- Added a `daily-overview-sky` layout wrapper around `MoonPhaseWidget` and `DailyAlignmentPreview`.
- On desktop, the Moon Phase widget and Daily Alignment preview now sit in a shared two-column sky lane instead of separate full-width slabs.
- Tightened moon widget dimensions inside the sky lane so the phase image stays first in hierarchy without crowding the copy.
- Tightened Daily Alignment preview spacing and text sizing for a compact dashboard read.
- Kept tablet and mobile stacking through existing responsive breakpoints.
- `npm run build` passes.
- `npm run test:e2e` passes.
- Browser smoke check at `http://127.0.0.1:5174/` confirmed the sky lane renders as two desktop columns, with Daily Alignment and Moon Phase on the same row and no horizontal overflow.

Debug path:

- If CSS gets too specific, use small reusable class names.
- Avoid breaking existing Birth Chart and Human Design styles.

Rollback:

- Revert CSS changes from this increment only.

Permission gate:

- Ask before test expansion or deep tab planning.

## Phase 5: Stable URL And Test Support

### Increment 5.1: Add dailyDate test override

Goal:
Make today-based features stable in automated tests.

Files likely touched:

- `src/App.tsx`
- `src/components/archetype/DailyOverviewCard.tsx`
- `src/lib/archetype/useDailyDate.ts`, optional new helper
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Add support for `dailyDate=YYYY-MM-DD`.
- This should not replace `birthDate`.
- `dailyDate` controls the daily sky and moon phase only.
- `birthDate` controls natal chart and Life Path only.
- If `dailyDate` is missing, use the real current date.
- Keep URL handling simple and do not interfere with `useBirthData`.
- Added `src/lib/archetype/useDailyDate.ts`.
- `useDailyDate` parses `dailyDate=YYYY-MM-DD` as browser-local noon, returns the real current date when missing or invalid, and ignores unrelated browser history events so tab navigation remains stable.
- Updated `src/App.tsx` to pass `dailyDate` into `DailyOverviewCard`.
- Updated `DailyOverviewCard` to calculate Daily Alignment and Moon Phase from the passed `dailyDate`.
- Added e2e coverage for `/?dailyDate=2026-05-19`, including refresh stability and a separate `birthDate` profile URL.

Manual checks:

- Open `/` and confirm current date is used.
- Open `/?dailyDate=2026-05-19` and confirm the same moon phase/report remains stable on refresh.
- Confirm `birthDate` still works separately.
- Confirm `dashboardTab` and `birthChartSection` still work.
- `npm run build` passed.
- `npm run test:e2e` passed with 18 tests.
- Browser smoke check passed at `http://127.0.0.1:5174/?dailyDate=2026-05-19`: no horizontal overflow, centered moon visual, and fixed Waxing Crescent daily context.

Expected output:

- Stable daily feature testing without breaking birth data URL behavior.

Debug path:

- If `App.tsx` becomes cluttered, create a tiny `useDailyDate` helper.
- If invalid date is passed, fall back to current date with no visible error.

Rollback:

- Remove `dailyDate` parsing and test cases.

Permission gate:

- Ask before adding e2e coverage.

### Increment 5.2: Add e2e coverage for dashboard moon phase and daily alignment

Goal:
Lock the first daily feature behavior.

Files likely touched:

- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Test that the plain dashboard renders `Current Moon Phase`.
- Test that a fixed `dailyDate` renders a phase title.
- Test that moon visual, illumination percent, Daily Alignment preview, and choice cue are present.
- Test no horizontal overflow on mobile.
- Existing dashboard tests now cover the plain dashboard moon widget, Daily Alignment preview, choice cue, and generic live-date illumination.
- The fixed `dailyDate=2026-05-19` route now asserts `Waxing Crescent`, browser-local illumination percent, Daily Alignment phase text, choice cue copy, refresh stability, and separate `birthDate` data.
- The mobile overflow test now uses `dailyDate=2026-05-19` so the visual aria-label and phase heading are exact and stable.
- Playwright pins `timezoneId: 'America/New_York'` so browser-local date parsing is deterministic in the automated suite.

Manual checks:

- Run `npm run build`.
- Run `npm run test:e2e`.
- `npm run build` passed.
- `npm run test:e2e` passed with 18 tests.

Expected output:

- Tests pass and protect the dashboard widget.

Debug path:

- Avoid testing exact real-time current date values.
- Use fixed `dailyDate` for exact assertions.
- Use generic text assertions for live current date.

Rollback:

- Revert test additions.

Permission gate:

- Ask before creating closeout docs.

## Phase 6: Blueprint And Closeout Documentation

### Increment 6.1: Update blueprint index and runbook

Goal:
Document the daily feature so future work does not drift.

Files likely touched:

- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- `_blueprints/archetype-dashboard/history/daily-alignment-moon-widget-closeout.md`

Implementation notes:

- Add manual checks for Moon Phase widget, `dailyDate` override, Daily Alignment preview, and no-overflow responsive check.
- Add feature status to blueprint index.
- Write closeout summary only after code and tests pass.
- Added `Follow-up: Daily Alignment and Moon Phase dashboard feature` to `_blueprints/INDEX.md`.
- Added `Daily Overview Sky` checks to `_blueprints/archetype-dashboard/runbooks/manual-checks.md`.
- Added `_blueprints/archetype-dashboard/history/daily-alignment-moon-phase-closeout.md`.
- Closeout notes document browser-local `dailyDate` parsing and the fact that the current moon phase scope does not require browser geolocation.

Manual checks:

- Confirm docs match actual implemented behavior.
- Confirm no future features are claimed as complete.
- `npm run build` passed after browser-local daily date correction.
- `npm run test:e2e` passed with 18 tests after browser-local daily date correction.
- Browser smoke check passed at `http://127.0.0.1:5174/?dailyDate=2026-05-19`.

Expected output:

- Blueprint and runbook reflect the new dashboard feature.

Debug path:

- If implementation changed scope, document the actual scope, not the original idea.

Rollback:

- Revert docs additions.

Permission gate:

- Ask before planning full Moon Phase page or Daily Alignment tab.

## Phase 7: Later Deep Daily Alignment Tab

Do not build this in the first implementation unless Britton approves after the dashboard widget is stable.

### Increment 7.1: Plan Daily Alignment tab shell

Goal:
Plan a deeper Daily Alignment tab.

Files likely touched later:

- `src/App.tsx`
- `src/components/archetype/DailyAlignmentTab.tsx`
- `src/components/archetype/ArchetypeDashboardShell.tsx`, only if tab types need extension
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Future tab sections:

- Today's Sky
- Moon Mood
- Major Alignments
- Personal Birth Chart Contacts
- Self-Actualization Practice
- Reflection Prompts
- Chart Honesty note

Scope note:

- Do not build this until the dashboard widget and overview synopsis are stable.

Planning output:

- Added `_blueprints/archetype-dashboard/current/daily-alignment-tab-shell-plan.md`.
- The plan defines the future tab sections, product boundary, integration sketch, e2e coverage, rollback path, and implementation permission gate.
- No app code was changed for this increment.

## Phase 8: Later Moon Phase Page

Do not build this in the first implementation.

### Increment 8.1: Plan Moon Phase page

Goal:
Plan a dedicated Moon Phase page or deeper tab section later.

Future page sections:

- Current Moon Phase
- Moon phase visual
- Illumination percent
- Waxing or waning direction
- What this phase means
- How to work with it
- Upcoming New Moon, First Quarter, Full Moon, Third Quarter
- Journal prompts
- Optional birth chart connection
- Agency disclaimer

Scope note:

- For now, only build the dashboard widget. The full Moon Phase page is future work.

## Final Deliverable For This Planning Increment

Only produce:

1. The master plan document.
2. A short summary of where the plan was placed.
3. A clear next recommended increment.
4. A permission request before implementation.

Do not implement the plan unless Britton explicitly approves the next step.
