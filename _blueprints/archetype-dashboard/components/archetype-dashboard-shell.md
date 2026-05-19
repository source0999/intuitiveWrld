---
feature: archetype-dashboard
status: active
phase: 2
increment: "2.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/ArchetypeDashboardShell.tsx
  - src/App.tsx
manual_checks:
  - npm run build
  - open http://127.0.0.1:5173
---

# Archetype Dashboard Shell

Reusable shell for the Archetype Dashboard layout and tab navigation.

## Current Behavior

- Owns the workspace header, status panel, birth data form placement, and dashboard tab panel.
- Receives tab configuration from `App.tsx`.
- Tracks the active tab locally with accessible `tab` / `tabpanel` wiring.
- Keeps all tab content connected to the same shared birth data source.
