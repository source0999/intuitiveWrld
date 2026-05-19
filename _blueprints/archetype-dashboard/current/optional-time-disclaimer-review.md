---
feature: archetype-dashboard
status: active
phase: 3
increment: "logic-review"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - masterPlan.md
  - src/lib/archetype/useBirthData.ts
  - src/components/archetype/BirthDataForm.tsx
  - src/components/archetype/DailyOverviewCard.tsx
  - src/components/archetype/AstrologyTab.tsx
manual_checks:
  - npm run build
---

# Optional Birth Time Logic Review

## Decision

Birth time is optional across the dashboard. Empty time is valid state, not an error state.

## Stability Review

The current data model is stable for optional time because `BirthData.time` can remain an empty string and every consumer already receives the same shared object. Date-only systems can ignore time, while time-sensitive systems can branch on whether time is present.

The URL behavior is stable after the latest change:

- Plain `/` starts blank.
- Explicit `birthDate` URL params preload the date.
- Entered birth date/time/place write to URL params.
- Name does not write to the URL.
- Old localStorage birth data no longer repopulates the page.

## Implementation Gap Before Phase 4

The rule is sound, but disclaimer UI is not fully implemented yet.

Before moving to Human Design, add a shared disclaimer component and mount it in:

- Daily Overview
- Birth Chart

Then reuse the same component in:

- Human Design
- Life Path

## Recommended Component Contract

```ts
type AccuracyDisclaimerProps = {
  system: 'overview' | 'astrology' | 'human-design' | 'life-path'
  hasBirthTime: boolean
}
```

This keeps wording centralized and prevents each tab from drifting into slightly different rules.
