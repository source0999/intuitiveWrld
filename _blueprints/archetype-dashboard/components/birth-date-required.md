---
feature: archetype-dashboard
status: active
phase: 5
increment: "integration-followup"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/BirthDateRequired.tsx
  - src/components/archetype/AstrologyTab.tsx
  - src/components/archetype/HumanDesignTab.tsx
manual_checks:
  - npm run build
---

# Birth Date Required

Shared empty state for chart tabs that should not show static MVP data before the user enters a birth date.

## Current Behavior

- Birth Chart shows a waiting state until `birthData.date` exists.
- Human Design shows a waiting state until `birthData.date` exists.
- Life Path already has its own waiting state.
