# Astrology Accuracy Labels And Source Notes

Date: May 19, 2026

## Summary

Added visible Birth Chart calculation-basis notes so the chart names its astrology framework directly instead of leaving users to infer it from the calculated placements.

## Changes

- Added an `Astrology Calculation Basis` card to the Birth Chart Overview.
- Labeled the chart as Tropical / Western astrology.
- Labeled placement calculations as geocentric ecliptic longitudes.
- Labeled houses as Whole Sign houses when exact birth time and resolved place are available.
- Stated that Astronomy Engine calculations run locally.
- Stated that no external astrology API is used.
- Noted that sidereal or Vedic systems may produce different signs and house emphases.
- Added Playwright assertions for the visible basis/source labels.

## Scope Guard

- Birth Chart only.
- Did not work on Human Design.
- Did not work on Life Path.
- Did not add a chart wheel.
- Did not add an external API.
- Did not deploy or update the GitHub Pages link.

## Verification

- `npm run build`
- `npm run test:e2e`
- Manual browser check for Overview basis/source labels and mobile overflow.
