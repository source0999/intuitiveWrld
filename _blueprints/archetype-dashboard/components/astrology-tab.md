---
feature: archetype-dashboard
status: active
phase: 3
increment: "3.1"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/AstrologyTab.tsx
  - src/lib/archetype/astrologyChart.ts
  - src/App.tsx
  - src/style.css
manual_checks:
  - npm run build
  - open Birth Chart tab
---

# Astrology Tab

Static first-pass Birth Chart tab for the Archetype Dashboard.

## Current Behavior

- Shows the Big Three as dedicated placement cards.
- Shows inner/personal planets in a compact list.
- Shows house emphasis themes.
- Shows aspect-pattern themes without degree-level claims.
- Shows a Birth Chart accuracy disclaimer and labels the current content as static MVP reference data.
- Hides static chart content until a shared birth date exists.
- Shows static chart content only for the known static MVP reference date.
- Shows a live-calculation-unavailable state for other dates.
- Uses static chart content for the MVP shell.
- Leaves exact degree/aspect calculation for a later ephemeris-backed phase.
