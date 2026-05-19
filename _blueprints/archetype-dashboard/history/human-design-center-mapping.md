# Human Design MVP Center Mapping

Date: 2026-05-18

## Summary

Human Design now renders MVP defined/open center states derived from the current gate seeds.

## Files

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

## Notes

- Seeded gates map into center definitions.
- Centers with no seeded gates render as open.
- This is still MVP mapping; final Human Design mechanics remain pending for the dedicated engine.
- The pending message now only lists Type and Channels.

## Verification

- `npm run build`
- `npm run test:e2e`
