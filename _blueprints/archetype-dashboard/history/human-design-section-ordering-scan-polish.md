# Human Design Section Ordering And Scan Polish

Date: 2026-05-18

## Scope

Improved Human Design tab scan order by consolidating Type, Authority, and Profile into one top-level foundation snapshot.

## Files Touched

- `src/components/archetype/HumanDesignTab.tsx`
- `tests/e2e/archetype-dashboard.spec.ts`
- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`

## Behavior

- Replaced three separate Type, Authority, and Profile sections with `MVP Foundation Snapshot`.
- Snapshot cards now show Type / Strategy, Authority / Cue, and Profile / Lines.
- Deeper input, gate, center, channel, and pending-engine sections remain below the snapshot.
- E2E now verifies the new snapshot labels and still confirms Human Design signatures vary.

## Verification

- `npm run build`
- `npm run test:e2e`

## Next Increment

Human Design mobile scan QA.
