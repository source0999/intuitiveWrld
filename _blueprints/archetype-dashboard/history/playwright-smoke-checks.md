# Playwright Smoke Checks

Date: 2026-05-18

## Summary

Added terminal-run frontend smoke checks with Playwright so key manual flows can be verified faster.

## Files

- `package.json`
- `package-lock.json`
- `playwright.config.ts`
- `tests/e2e/archetype-dashboard.spec.ts`
- `src/lib/archetype/birthData.ts`

## Notes

- Tests run on isolated port `5174` so they do not depend on the user's active dev server at `5173`.
- The suite checks blank load, variable Astrology output, Life Path date changes, and wider city metadata resolution.
- The first test run caught and fixed a real `birthDate`-only URL crash caused by `undefined` overriding normalized defaults.

## Verification

- `npm run build`
- `npm run test:e2e`
