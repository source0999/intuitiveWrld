---
feature: archetype-dashboard
status: active
phase: 0
increment: "0.1-0.2"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - _blueprints/INDEX.md
  - _blueprints/archetype-dashboard/_schema/blueprint-frontmatter.schema.md
  - _blueprints/archetype-dashboard/runbooks/manual-checks.md
  - src/App.tsx
  - src/style.css
manual_checks:
  - npm run build
---

# Phase 0 Start

The repository now has a React TypeScript foundation and the first Cartographer-style blueprint tracking folders.

## Notes

- The original master plan references a Next.js app route. This repo has been initialized as a Vite React app, so the first dashboard surface lives in `src/App.tsx`.
- Shared birth data input, tab navigation, local storage persistence, and a simple Life Path calculation are in place as the first working slice.
