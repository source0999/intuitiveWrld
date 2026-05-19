---
feature: archetype-dashboard
status: active
phase: 1
increment: "1.2"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/lib/archetype/birthData.ts
  - src/lib/archetype/useBirthData.ts
  - src/lib/archetype/calculateLifePath.ts
manual_checks:
  - npm run build
---

# Birth Data Utilities

Shared state and calculation utilities for the Archetype Dashboard.

## Current Behavior

- `useBirthData` reads initial state from URL params only.
- Plain `/` starts with a blank profile instead of resurrecting old local data.
- Birth date, birth time, and birth place are mirrored into URL params with `replaceState`.
- Legacy `name` and `birthName` URL params are stripped before React loads to avoid a Vite dev blank-screen state.
- The default profile starts blank; no sample person name is injected.
- `calculateLifePath` provides the first local calculation primitive.
