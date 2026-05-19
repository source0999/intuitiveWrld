---
feature: archetype-dashboard
status: complete
phase: 5
increment: "static-reference-gate"
owner: Britton
source_plan: masterPlan.md
code_paths:
  - src/lib/archetype/referenceProfile.ts
  - src/components/archetype/CalculationUnavailable.tsx
  - src/components/archetype/AstrologyTab.tsx
  - src/components/archetype/HumanDesignTab.tsx
  - src/components/archetype/BirthPlaceInput.tsx
  - src/lib/archetype/placeSuggestions.ts
manual_checks:
  - npm run build
  - browser check: non-reference dates do not show static chart data
---

# Static Reference Gate Closeout

Birth Chart and Human Design no longer show hardcoded data for arbitrary birth profiles.

## Completed

- Added `referenceProfile` helper.
- Added live-calculation-unavailable state.
- Gated Birth Chart static content to `1999-05-28`.
- Gated Human Design static content to `1999-05-28`.
- Added local birth-place autocomplete suggestions.

## Verification

- `npm run build` passes.
- `1999-04-28` shows live calculation not connected for Birth Chart and Human Design.
- `1999-05-28` reveals the current static MVP reference content.
- Birth place suggestions include `Homewood, Alabama, United States`.
