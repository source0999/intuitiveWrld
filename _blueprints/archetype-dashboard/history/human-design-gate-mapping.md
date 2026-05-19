# Human Design MVP Gate Mapping

Date: 2026-05-18

## Summary

Human Design now renders deterministic MVP gate theme seeds from the calculated birth and design moments.

## Files

- `src/lib/archetype/calculateHumanDesign.ts`
- `src/components/archetype/HumanDesignTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

## Notes

- Gate themes vary by birth/design moments and resolved place seed.
- This is explicitly labeled as MVP gate mapping, not final Human Design ephemeris output.
- Type, Centers, and Channels remain pending for the dedicated engine.

## Verification

- `npm run build`
- `npm run test:e2e`
