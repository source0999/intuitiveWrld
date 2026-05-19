---
feature: archetype-dashboard
status: active
phase: 1
increment: "1.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/BirthDataForm.tsx
  - src/lib/archetype/birthData.ts
manual_checks:
  - npm run build
---

# Birth Data Form

Reusable form surface for the Archetype Dashboard shared birth data input.

## Current Behavior

- Captures name, birth date, birth time, and birth place.
- Birth date uses a text-style `MM/DD/YYYY` input to avoid native date picker typing issues.
- Birth place uses a datalist selector with local city/region suggestions.
- Shows the shared optional birth time disclaimer.
- Receives all state from the parent dashboard.
- Emits a complete `BirthData` object on each field update.
