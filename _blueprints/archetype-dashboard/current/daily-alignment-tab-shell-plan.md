# Daily Alignment Tab Shell Plan

Status: planned, not built  
Date: 2026-05-19  
Parent plan: `_blueprints/archetype-dashboard/current/daily-alignment-moon-phase-master-plan.md`

## Purpose

Create a deeper Daily Alignment tab after the Daily Overview widget has proven stable. The tab should expand the same daily sky calculation into a scannable, agency-centered daily report without becoming a horoscope feed or prediction engine.

## Product Boundary

- Build a work surface, not a marketing page.
- Keep the Daily Overview compact; the full tab should hold the deeper reading.
- Use the existing `calculateDailyAlignment(date)` and `useDailyDate()` foundations.
- Keep `dailyDate=YYYY-MM-DD` as the stable preview/test override.
- Keep `birthDate` separate from `dailyDate`.
- Do not claim personal transits to the natal chart until a dedicated birth-chart-contact calculation is implemented.

## Proposed Tab Sections

1. `Today's Sky`
   - Current date context.
   - Main alignment summary.
   - Top sky aspect cards from `strongestAspects`.
   - Clear note that this is current sky context, not personal prediction.

2. `Moon Mood`
   - Current Moon Phase visual.
   - Illumination percent.
   - Waxing/waning motion.
   - Summary and self-actualization cue from `calculateMoonPhase`.

3. `Major Alignments`
   - Up to three strongest daily aspects.
   - Bodies, aspect type, orb, theme, and plain-language interpretation.
   - Avoid fate language and avoid telling the user what will happen.

4. `Personal Birth Chart Contacts`
   - Future gated section.
   - Empty state should explain that personal contacts require a dedicated comparison between current transits and natal placements.
   - Do not fake this with the current generic daily calculation.

5. `Self-Actualization Practice`
   - One grounded practice based on the main alignment and moon phase.
   - Keep it behavioral and small enough to act on.

6. `Reflection Prompts`
   - Three prompts.
   - Prompts should ask the user to observe, choose, and integrate rather than predict outcomes.

7. `Chart Honesty Note`
   - Explain that sky context is symbolic and reflective.
   - Mention exact birth time only when personal contacts are added later.

## Suggested Components

- `src/components/archetype/DailyAlignmentTab.tsx`
- Optional small child components:
  - `DailyAlignmentAspectCard.tsx`
  - `DailyAlignmentPractice.tsx`
  - `DailyAlignmentPrompts.tsx`

## Integration Sketch

- Extend `ArchetypeTabId` with `daily-alignment`.
- Add a new tab in `App.tsx`:
  - label: `Daily Alignment`
  - eyebrow: `Today`
  - title: `Daily Alignment`
  - render: `<DailyAlignmentTab dailyDate={dailyDate} birthData={birthData} />`
- Reuse `dailyDate` from `useDailyDate()` rather than adding another date source.
- Reuse `calculateDailyAlignment(dailyDate)` inside the tab or pass a memoized calculation from `App` if duplication becomes noisy.

## Test Plan

- Add e2e coverage that `?dashboardTab=daily-alignment&dailyDate=2026-05-19` opens the tab.
- Assert `Today's Sky`, `Moon Mood`, `Major Alignments`, `Self-Actualization Practice`, `Reflection Prompts`, and `Chart Honesty Note`.
- Assert Waxing Crescent fixed-date content under the Playwright `America/New_York` timezone.
- Assert no horizontal overflow at mobile width near 390px.
- Assert `birthDate` can coexist with `dailyDate` without changing the daily sky calculation.

## Rollback

- Remove `DailyAlignmentTab.tsx`.
- Remove the `daily-alignment` tab id and `App.tsx` tab registration.
- Remove related CSS and e2e assertions.
- Keep `calculateDailyAlignment`, `DailyAlignmentPreview`, `MoonPhaseWidget`, and `dailyDate` because they belong to the completed dashboard widget.

## Permission Gate

Ask before implementing this tab. The dashboard widget is complete; this plan only defines the next buildable shape.
