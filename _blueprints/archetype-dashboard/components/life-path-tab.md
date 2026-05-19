---
feature: archetype-dashboard
status: active
phase: 5
increment: "5.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/LifePathTab.tsx
  - src/lib/archetype/lifePathProfiles.ts
  - src/App.tsx
  - src/style.css
manual_checks:
  - npm run build
  - open Life Path tab
---

# Life Path Tab

Dedicated Life Path tab for the Archetype Dashboard.

## Current Behavior

- Uses the shared birth date and Life Path calculation.
- Shows the light date-only disclaimer.
- Shows the reduction math.
- Shows Life Path 7 interpretation when applicable.
- Includes an inline birth date input for direct editing.
