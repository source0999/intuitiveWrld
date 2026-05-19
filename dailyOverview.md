You are working in the Archetype Dashboard repo.

Goal:
Write a master implementation plan with phases and small increments for adding a Daily Alignment system and a Live Moon Phase dashboard widget.

Do not implement code yet.
Do not edit app source files yet.
Do not commit, push, deploy, or create unrelated changes.
This task is planning only.

Project context:
- This is a Vite React TypeScript Archetype Dashboard.
- The app already has:
  - src/App.tsx
  - src/components/archetype/ArchetypeDashboardShell.tsx
  - src/components/archetype/DailyOverviewCard.tsx
  - src/components/archetype/AstrologyTab.tsx
  - src/components/archetype/BirthChartMetrics.tsx
  - src/components/archetype/BirthChartSynthesis.tsx
  - src/components/archetype/AccuracyDisclaimer.tsx
  - src/lib/archetype/calculateAstrology.ts
  - src/lib/archetype/astrologyInterpretation.ts
  - src/lib/archetype/birthData.ts
  - src/lib/archetype/useBirthData.ts
  - tests/e2e/archetype-dashboard.spec.ts
  - _blueprints/archetype-dashboard/runbooks/manual-checks.md
  - _blueprints/INDEX.md
- Daily Overview already exists as the first dashboard surface.
- Birth Chart already calculates live tropical geocentric placements using astronomy-engine.
- The app already prefers plain-language, psychologically useful, non-deterministic interpretation.
- The app should not use an external astrology API for this first version.
- The live moon phase widget should come first.
- The full Moon Phase page should be planned for later, not built immediately.

Feature vision:
Create a Daily Alignment experience that gives a daily planetary alignment synopsis and frames the energy through self-actualization.

The user should feel:
- informed, not controlled
- grounded, not fatalistic
- spiritually connected, but still personally responsible
- guided toward practical choices

Core principle:
The sky describes symbolic weather. It does not decide the user’s fate. The user chooses how to respond.

Required planning output:
Create or update a planning document named:

dailyAlignmentMoonPhaseMasterPlan.md

If there is an existing more appropriate blueprint path, choose the best repo-consistent path, but explain your choice.

The plan must include:
- phases
- small increments
- goal per increment
- files likely touched
- implementation notes
- manual checks
- expected outputs
- debug paths
- rollback notes
- permission gate after each phase
- clear scope guard for what is not being built yet

Do not implement the plan unless I explicitly approve the next step.

Plan structure to write:

# Daily Alignment And Moon Phase Master Plan

## Current Repo Baseline
Summarize the current foundation:
- Daily Overview exists.
- Birth Chart live calculation exists.
- astronomy-engine is already in use.
- Shared birth data and URL state exist.
- Playwright tests exist.
- Current app has dashboard tabs for Daily Overview, Birth Chart, Human Design, and Life Path.

## Product Direction
Explain the feature in plain language:
Daily Alignment is not a horoscope feed. It is a self-mastery daily report.
It should show current sky patterns, the current Moon phase, and practical self-actualization cues.
It should avoid deterministic phrasing like “this will happen to you.”
Use phrasing like:
- “This may highlight...”
- “Today’s invitation is...”
- “A grounded way to work with this is...”
- “Notice the pattern, then choose your response.”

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
- dailyAlignmentMoonPhaseMasterPlan.md or _blueprints/archetype-dashboard/current/daily-alignment-moon-phase-master-plan.md
- _blueprints/INDEX.md, only if repo conventions suggest indexing new plans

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
- Confirm git diff is docs-only.

Expected output:
- A complete master plan document for Daily Alignment and Moon Phase Widget.

Debug path:
- If blueprint location is unclear, inspect _blueprints/INDEX.md and existing archetype-dashboard docs.
- Choose the least disruptive location and explain why.

Rollback:
- Delete the new plan file or revert only the docs changes.

Permission gate:
Stop after this increment and ask Britton before implementing Phase 1.

## Phase 1: Moon Phase Calculation Foundation

### Increment 1.1: Inspect existing astrology helpers
Goal:
Identify reusable helpers inside calculateAstrology.ts before creating new moon logic.

Files likely touched:
- No changes required unless documenting findings in the plan closeout.

Implementation notes:
- Look for existing date normalization, timezone handling, zodiac helpers, aspect helpers, and astronomy-engine import patterns.
- Do not duplicate large helper logic if it can be extracted safely later.
- Do not refactor calculateAstrology.ts yet unless explicitly approved.

Manual checks:
- Confirm how current Birth Chart creates a calculation Date.
- Confirm how missing birth time is handled.
- Confirm astronomy-engine import style.

Expected output:
- A short notes section in the plan or closeout explaining what can be reused.

Debug path:
- If helper extraction is risky, plan a separate increment for helper extraction instead of doing it inside moon phase work.

Rollback:
- Docs-only, no rollback needed beyond reverting notes.

Permission gate:
Ask before touching calculation code.

### Increment 1.2: Add moon phase calculation utility
Goal:
Create a standalone local moon phase utility.

Files likely touched:
- src/lib/archetype/calculateMoonPhase.ts

Implementation notes:
- Use astronomy-engine locally.
- Prefer the library MoonPhase function if available in the installed version.
- Return a typed object such as:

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

- Keep interpretation short and plain.
- Avoid mystical overclaiming.
- Make the calculation deterministic.
- Accept an optional Date input so tests can use fixed dates.
- If exact illumination is not directly available from astronomy-engine, derive a reasonable illumination estimate from phase angle and document the formula in comments.

Manual checks:
- Run npm run build.
- Create a quick local test route or temporary console check only if needed, then remove temporary code.
- Confirm each phase bucket is reachable from known phase angles.

Expected output:
- A typed moon phase utility that can be imported by UI components.

Debug path:
- If the installed astronomy-engine API differs from docs, inspect node_modules type definitions or package exports.
- If MoonPhase is unavailable, calculate Sun/Moon ecliptic longitude difference using existing astronomy-engine functions already used in calculateAstrology.ts.

Rollback:
- Remove src/lib/archetype/calculateMoonPhase.ts.

Permission gate:
Ask before adding UI.

### Increment 1.3: Add unit-style coverage or e2e stable coverage for moon phase buckets
Goal:
Prevent the moon phase utility from drifting.

Files likely touched:
- tests/e2e/archetype-dashboard.spec.ts, or a new test file if the repo supports unit tests
- package.json only if a test script already exists and needs no new dependency

Implementation notes:
- Do not add heavy new test tooling unless necessary.
- Prefer Playwright coverage if that is the repo standard.
- Use fixed dates or direct calculation dates.
- Test at least:
  - phase title renders
  - illumination percent renders
  - visual label or graphic hook renders

Manual checks:
- npm run build
- npm run test:e2e

Expected output:
- A stable test around moon phase display or calculation.

Debug path:
- If true astronomical date expectations are too brittle, test the mapping helper with controlled phase angles instead of real dates.

Rollback:
- Revert the test additions.

Permission gate:
Ask before dashboard UI implementation.

## Phase 2: Live Moon Phase Dashboard Widget

### Increment 2.1: Build MoonPhaseWidget component
Goal:
Create the desktop widget component without changing layout too much.

Files likely touched:
- src/components/archetype/MoonPhaseWidget.tsx
- src/style.css

Implementation notes:
- Component props should accept a MoonPhaseCalculation object, or accept date and calculate internally only if that keeps DailyOverviewCard cleaner.
- Show:
  - moon visual
  - phase title
  - illumination percent
  - waxing or waning direction
  - one short meaning
  - one self-actualization cue
- Use an inline SVG or CSS moon disc for the visual.
- Do not depend on external image assets for the first pass.
- The visual should be accessible:
  - aria-label should include the phase title and illumination percent.
  - Text should not rely only on the image.
- Desktop focus first.
- Still avoid horizontal overflow on mobile.

Suggested display copy:
Title: Current Moon Phase
Example body:
“Waxing Crescent”
“34% illuminated”
“Build gently. Choose one small action that proves your intention is real.”

Manual checks:
- npm run build
- Open dashboard.
- Confirm widget renders.
- Confirm moon visual appears.
- Confirm phase title appears.
- Confirm illumination percent appears.
- Confirm copy is readable on desktop.
- Quick mobile width check for no horizontal overflow.

Expected output:
- A reusable MoonPhaseWidget component.

Debug path:
- If SVG masking becomes too complex, use simple CSS classes per phase first.
- If exact shape is visually imperfect, prioritize title, percent, and no layout break.

Rollback:
- Remove MoonPhaseWidget and related CSS.

Permission gate:
Ask before wiring into DailyOverviewCard.

### Increment 2.2: Wire MoonPhaseWidget into DailyOverviewCard
Goal:
Display the live moon phase widget on the Daily Overview dashboard.

Files likely touched:
- src/components/archetype/DailyOverviewCard.tsx
- src/components/archetype/MoonPhaseWidget.tsx
- src/lib/archetype/calculateMoonPhase.ts
- src/style.css
- tests/e2e/archetype-dashboard.spec.ts

Implementation notes:
- Place the widget in the Daily Overview surface where it feels like a “today” signal.
- Do not clutter the existing Life Path and birth data tiles.
- The widget should work even when no birth data is entered, because moon phase is current-day global context.
- The widget may use the user’s local current date by default.
- For tests, support a stable daily date override.

Stable test date options:
Option A:
- Read dailyDate=YYYY-MM-DD from URL inside App or DailyOverviewCard and pass it down.

Option B:
- Keep UI using current date, but tests only assert generic text that is always present.

Preferred:
Option A, because future Daily Alignment reports will also need stable dates.

Manual checks:
- Open plain root URL and confirm widget appears before birth data is entered.
- Enter birth date and confirm widget still appears.
- Refresh and confirm no crash.
- npm run build.
- npm run test:e2e.

Expected output:
- Daily Overview has a working Current Moon Phase widget.

Debug path:
- If dailyDate URL handling gets messy, isolate it in a helper and keep birthData URL state untouched.
- Do not break existing birthDate, birthTime, birthPlace URL params.

Rollback:
- Remove widget wiring from DailyOverviewCard.
- Keep calculateMoonPhase utility if it is clean and tested, unless asked to fully revert.

Permission gate:
Ask before adding daily planetary synopsis.

## Phase 3: Daily Alignment Calculation And Summary Foundation

### Increment 3.1: Add daily alignment calculation utility
Goal:
Create a calculation layer for current planetary alignment without adding the full deep tab yet.

Files likely touched:
- src/lib/archetype/calculateDailyAlignment.ts
- src/lib/archetype/calculateMoonPhase.ts, only if shared date helpers are needed
- src/lib/archetype/calculateAstrology.ts, only if safe helper extraction is approved

Implementation notes:
- Calculate current transiting positions for:
  - Sun
  - Moon
  - Mercury
  - Venus
  - Mars
  - Jupiter
  - Saturn
- Include signs and longitudes.
- Include a small set of major current sky aspects:
  - conjunction
  - opposition
  - square
  - trine
  - sextile
- Rank by tightest orb.
- Cap the overview to the strongest one to three patterns.
- Include moon phase from calculateMoonPhase.
- Accept optional date override for tests.

Return shape example:

type DailyAlignmentCalculation = {
  date: Date
  moonPhase: MoonPhaseCalculation
  transits: DailyTransitPlacement[]
  strongestAspects: DailyTransitAspect[]
  strongestTheme: string
  energyTone: string
  agencyCue: string
}

Manual checks:
- npm run build.
- Confirm the utility compiles.
- Confirm no UI changes yet unless approved.

Expected output:
- Daily alignment calculation foundation exists.

Debug path:
- If Mercury or other planets have API issues, follow existing calculateAstrology body calculation patterns.
- Keep the first version simple and local.

Rollback:
- Remove calculateDailyAlignment.ts.

Permission gate:
Ask before adding interpretation copy.

### Increment 3.2: Add deterministic daily alignment interpretation
Goal:
Create plain-language interpretation for daily sky patterns.

Files likely touched:
- src/lib/archetype/dailyAlignmentInterpretation.ts
- src/lib/archetype/calculateDailyAlignment.ts

Implementation notes:
- No AI generated copy in runtime.
- Use deterministic templates and mapping tables.
- Tone should be warm, clear, grounded, and easy to understand.
- Avoid words that feel too technical on the dashboard.
- Avoid “metrics,” “engine,” “calculation,” “synthesis,” and other terms that may fall flat for normal users.
- Good labels:
  - Today’s Tone
  - What The Sky Is Highlighting
  - How To Work With It
  - Your Choice Point
- Bad labels:
  - Transit Metrics
  - Engine Output
  - Synthesis Layer
  - Deterministic Calculation Result

Interpretation rules:
- Never say a planet causes behavior.
- Never say the user must do something because of the sky.
- Always include a choice-based cue.
- Use “may,” “can,” “invites,” “highlights,” and “practice.”

Manual checks:
- npm run build.
- Read generated copy for at least three fixed dates.
- Confirm copy feels digestible and not too technical.

Expected output:
- Daily alignment interpretation functions exist and can feed the overview.

Debug path:
- If copy is repetitive, add a small mapping by aspect type, planet pair, and moon phase.
- Keep variety deterministic.

Rollback:
- Remove dailyAlignmentInterpretation.ts and related imports.

Permission gate:
Ask before showing daily alignment on the dashboard.

## Phase 4: Daily Overview Alignment Synopsis

### Increment 4.1: Add compact Daily Alignment preview to Daily Overview
Goal:
Show a short daily planetary synopsis on the dashboard, next to or below the moon widget.

Files likely touched:
- src/components/archetype/DailyOverviewCard.tsx
- src/lib/archetype/calculateDailyAlignment.ts
- src/lib/archetype/dailyAlignmentInterpretation.ts
- src/style.css
- tests/e2e/archetype-dashboard.spec.ts

Implementation notes:
- Keep this compact.
- The Daily Overview should not become a giant report.
- Suggested sections:
  - Today’s Tone
  - Main Alignment
  - Moon Phase
  - Your Choice Point
- Mention the full Daily Alignment page is planned later only if it does not create a dead button.
- Do not add the full tab yet unless Phase 5 is approved.
- Keep dashboard language plain and self-actualization based.

Example copy style:
“Today may highlight the tension between planning and emotional response. The move is not to suppress either one. Pause, name what is true, then choose one practical next step.”

Manual checks:
- Open dashboard with no birth data.
- Confirm Daily Alignment preview appears.
- Confirm it does not pretend to be personalized without birth data.
- Enter birth date, time, and place.
- Confirm preview still renders.
- npm run build.
- npm run test:e2e.

Expected output:
- Dashboard now has:
  - live Moon Phase widget
  - current phase title and visual
  - basic daily planetary synopsis
  - self-actualization cue

Debug path:
- If DailyOverviewCard gets too large, extract DailyAlignmentPreview.tsx.
- If layout becomes crowded, move older signal tiles lower rather than removing them.

Rollback:
- Remove Daily Alignment preview wiring.
- Keep MoonPhaseWidget if it is stable.

Permission gate:
Ask before adding a new tab or deeper page.

### Increment 4.2: Desktop polish pass for dashboard widget layout
Goal:
Make the Moon Phase and Daily Alignment preview feel intentional on desktop.

Files likely touched:
- src/style.css
- src/components/archetype/DailyOverviewCard.tsx
- src/components/archetype/MoonPhaseWidget.tsx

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
- Confirm visual hierarchy:
  1. phase image
  2. phase title
  3. today’s tone
  4. choice cue

Expected output:
- Dashboard widget feels polished enough for first release.

Debug path:
- If CSS gets too specific, use small reusable class names.
- Avoid breaking existing Birth Chart and Human Design styles.

Rollback:
- Revert CSS changes from this increment only.

Permission gate:
Ask before test expansion or deep tab planning.

## Phase 5: Stable URL And Test Support

### Increment 5.1: Add dailyDate test override
Goal:
Make today-based features stable in automated tests.

Files likely touched:
- src/App.tsx
- src/components/archetype/DailyOverviewCard.tsx
- src/lib/archetype/useDailyDate.ts, optional new helper
- tests/e2e/archetype-dashboard.spec.ts

Implementation notes:
- Add support for dailyDate=YYYY-MM-DD.
- This should not replace birthDate.
- dailyDate controls the daily sky and moon phase only.
- birthDate controls natal chart and Life Path only.
- If dailyDate is missing, use the real current date.
- Keep URL handling simple and do not interfere with useBirthData.

Manual checks:
- Open / and confirm current date is used.
- Open /?dailyDate=2026-05-19 and confirm the same moon phase/report remains stable on refresh.
- Confirm birthDate still works separately.
- Confirm dashboardTab and birthChartSection still work.

Expected output:
- Stable daily feature testing without breaking birth data URL behavior.

Debug path:
- If App.tsx becomes cluttered, create a tiny useDailyDate helper.
- If invalid date is passed, fallback to current date and optionally show no visible error.

Rollback:
- Remove dailyDate parsing and test cases.

Permission gate:
Ask before adding e2e coverage.

### Increment 5.2: Add e2e coverage for dashboard moon phase and daily alignment
Goal:
Lock the first daily feature behavior.

Files likely touched:
- tests/e2e/archetype-dashboard.spec.ts

Implementation notes:
Test:
- Plain dashboard renders Current Moon Phase.
- Fixed dailyDate renders phase title.
- Moon visual element is present.
- Illumination percent is present.
- Today’s Tone or Daily Alignment preview is present.
- Choice Point or self-actualization cue is present.
- No horizontal overflow on mobile.

Manual checks:
- npm run build.
- npm run test:e2e.

Expected output:
- Tests pass and protect the dashboard widget.

Debug path:
- Avoid testing exact real-time current date values.
- Use fixed dailyDate for exact assertions.
- Use generic text assertions for live current date.

Rollback:
- Revert test additions.

Permission gate:
Ask before creating closeout docs.

## Phase 6: Blueprint And Closeout Documentation

### Increment 6.1: Update blueprint index and runbook
Goal:
Document the daily feature so future work does not drift.

Files likely touched:
- _blueprints/INDEX.md
- _blueprints/archetype-dashboard/runbooks/manual-checks.md
- _blueprints/archetype-dashboard/history/daily-alignment-moon-widget-closeout.md

Implementation notes:
- Add manual checks for:
  - Moon Phase widget
  - dailyDate override
  - Daily Alignment preview
  - no-overflow responsive check
- Add feature status to blueprint index.
- Write closeout summary only after code and tests pass.

Manual checks:
- Confirm docs match actual implemented behavior.
- Confirm no future features are claimed as complete.

Expected output:
- Blueprint and runbook reflect the new dashboard feature.

Debug path:
- If implementation changed scope, document the actual scope, not the original idea.

Rollback:
- Revert docs additions.

Permission gate:
Ask before planning full Moon Phase page or Daily Alignment tab.

## Phase 7: Later Deep Daily Alignment Tab

Do not build this in the first implementation unless Britton approves after the dashboard widget is stable.

### Increment 7.1: Plan Daily Alignment tab shell
Goal:
Plan a deeper Daily Alignment tab.

Files likely touched later:
- src/App.tsx
- src/components/archetype/DailyAlignmentTab.tsx
- src/components/archetype/ArchetypeDashboardShell.tsx, only if tab types need extension
- src/style.css
- tests/e2e/archetype-dashboard.spec.ts

Future tab sections:
- Today’s Sky
- Moon Mood
- Major Alignments
- Personal Birth Chart Contacts
- Self-Actualization Practice
- Reflection Prompts
- Chart Honesty note

Scope note:
Do not build this until the dashboard widget and overview synopsis are stable.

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
For now, only build the dashboard widget. The full Moon Phase page is future work.

## Final Deliverable For This Codex Task
For this current task, only produce:
1. The master plan document.
2. Any needed blueprint index update if appropriate.
3. A short summary of where you placed the plan.
4. A clear next recommended increment.
5. A permission request before implementation.

Required final response:
- List files changed.
- Confirm whether changes are docs-only.
- Confirm no app source files were edited.
- Confirm no implementation was started.
- Recommend the next increment, likely Phase 1.1 or Phase 1.2.
- Ask for permission before starting implementation.