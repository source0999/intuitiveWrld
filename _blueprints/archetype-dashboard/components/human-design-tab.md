---
feature: archetype-dashboard
status: active
phase: 4
increment: "4.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/HumanDesignTab.tsx
  - src/lib/archetype/humanDesignChart.ts
  - src/App.tsx
  - src/style.css
manual_checks:
  - npm run build
  - open Human Design tab
---

# Human Design Tab

Static first-pass Human Design tab for the Archetype Dashboard.

## Current Behavior

- Shows Type, Strategy, and Authority.
- Shows a first centers list with defined/open state.
- Shows activated gate themes.
- Shows channel patterns.
- Uses `AccuracyDisclaimer` from the start.
- Labels content as static MVP reference data through the disclaimer.
- Hides static Human Design reference content until a shared birth date exists.
- Shows static Human Design content only for the known static MVP reference date.
- Shows a live-calculation-unavailable state for other dates.
- Leaves live Human Design calculation for a later backend/API phase.
