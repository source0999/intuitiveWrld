---
feature: archetype-dashboard
status: active
phase: 2
increment: "2.2"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/components/archetype/DailyOverviewCard.tsx
  - src/App.tsx
  - src/style.css
manual_checks:
  - npm run build
  - open http://127.0.0.1:5173
---

# Daily Overview Card

Dedicated overview card for the dashboard's first tab.

## Current Behavior

- Reads shared birth data from the dashboard.
- Shows a readiness label based on date, time, and place completion.
- Shows compact signal tiles for Life Path, editable birth date, birth time, and birth place.
- Lets the user enter birth date directly in the overview card with an `MM/DD/YYYY` input so the Life Path value appears in the same panel.
- Shows the accuracy disclaimer for missing or included birth time.
- Keeps the overview tab independent from the shell layout.
