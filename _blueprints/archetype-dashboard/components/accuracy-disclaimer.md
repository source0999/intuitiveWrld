---
feature: archetype-dashboard
status: active
phase: 3
increment: "disclaimer-retrofit"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/AccuracyDisclaimer.tsx
  - src/components/archetype/BirthDataForm.tsx
  - src/components/archetype/DailyOverviewCard.tsx
  - src/components/archetype/AstrologyTab.tsx
manual_checks:
  - npm run build
---

# Accuracy Disclaimer

Shared disclaimer panel for optional birth time and static MVP chart data.

## Current Behavior

- Shared Input explains birth time is optional.
- Daily Overview explains what remains useful and what may be approximate.
- Birth Chart explains that Ascendant/houses are provisional without time.
- Birth Chart also states that current content is static MVP reference data, not a live ephemeris calculation.
