---
feature: archetype-dashboard
status: active
phase: 0
increment: "1.1"
owner: Britton
source_plan: demo-design-port-master-plan.md
code_paths:
  - _blueprints/archetype-dashboard/current/demo-design-port-master-plan.md
manual_checks:
  - Confirm docs-only diff
  - Confirm no app source files changed
  - Confirm demo-to-main mapping is explicit
  - Confirm token extraction is plan-only
---

# Demo Design Port Master Plan

Status: active planning, not built  
Date: 2026-05-19  
Purpose: bring the updated Google AI Studio demo's warm, premium, mobile-first Intuitive Wrld design language into the real Archetype Dashboard in small, safe increments.

## Current Repo Baseline

The real app is a Vite React TypeScript app. The main application surface lives in `src/App.tsx` and uses the real dashboard shell in `src/components/archetype/ArchetypeDashboardShell.tsx`.

The real app uses dashboard tabs and internal section state, not the demo's separate routed page architecture. Existing URL behavior is product behavior and must remain stable:

- `dashboardTab`
- `birthChartSection`
- `birthDate`
- `birthTime`
- `birthPlace`
- birth-place metadata
- `dailyDate`

The real dashboard already has live product behavior:

- Daily Overview is live.
- Daily Alignment is live on the dashboard through real calculation utilities.
- Moon Phase is live on the dashboard through real calculation utilities.
- Birth Chart has internal sections and live astrology calculation logic.
- Human Design has MVP calculation foundations with boundary language.
- Life Path has calculation logic.
- Playwright e2e coverage exists in `tests/e2e/archetype-dashboard.spec.ts`.

The main app files are the source of truth for implementation:

- `src/App.tsx`
- `src/components/archetype/ArchetypeDashboardShell.tsx`
- `src/components/archetype/DailyOverviewCard.tsx`
- `src/components/archetype/DailyAlignmentPreview.tsx`
- `src/components/archetype/MoonPhaseWidget.tsx`
- `src/components/archetype/AstrologyTab.tsx`
- `src/components/archetype/BirthChartMetrics.tsx`
- `src/components/archetype/BirthChartSynthesis.tsx`
- `src/components/archetype/HumanDesignTab.tsx`
- `src/components/archetype/LifePathTab.tsx`
- `src/components/archetype/BirthDataForm.tsx`
- `src/components/archetype/BirthDateInput.tsx`
- `src/components/archetype/BirthPlaceInput.tsx`
- `src/components/archetype/AccuracyDisclaimer.tsx`
- `src/lib/archetype/calculateAstrology.ts`
- `src/lib/archetype/calculateDailyAlignment.ts`
- `src/lib/archetype/calculateMoonPhase.ts`
- `src/lib/archetype/calculateHumanDesign.ts`
- `src/lib/archetype/calculateLifePath.ts`
- `src/lib/archetype/useBirthData.ts`
- `src/lib/archetype/useDailyDate.ts`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

## Demo Design Baseline

The Google AI Studio demo presents the updated Intuitive Wrld aesthetic: warm cream, stone, and beige surfaces; deep teal primary accents; amber or terracotta highlights; soft glass cards; rounded panels; calmer typography; and a more premium mobile-first layout.

The demo has separate pages and routes:

- `/`
- `/dashboard`, redirecting to `/`
- `/birthchart`
- `/humandesign`
- `/lifepath`
- `/about`
- `*`, redirecting to `/`

The demo implementation includes:

- `demo/src/App.tsx`
- `demo/src/components/archetype/DashboardPage.tsx`
- `demo/src/components/archetype/BirthChartPage.tsx`
- `demo/src/components/archetype/HumanDesignPage.tsx`
- `demo/src/components/archetype/LifePathPage.tsx`
- `demo/src/components/archetype/AboutPage.tsx`
- `demo/src/components/archetype/Layout.tsx`
- `demo/src/components/archetype/TopNav.tsx`
- `demo/src/components/archetype/AccuracyDisclaimer.tsx`
- `demo/src/components/archetype/PresentationCarousel.tsx`
- `demo/src/data/astrologyData.ts`
- `demo/src/data/archetypeData.ts`
- `demo/src/hooks/useBirthData.ts`
- `demo/src/index.css`
- `demo/src/types.ts`

The demo also includes static archetype data, static astrology data, and localStorage-oriented birth data handling. Those are not authoritative for the real app.

`PresentationCarousel` exists in the demo, but it is intentionally skipped for the first port. Do not add guided presentation overlays, modal slide journeys, or carousel-driven onboarding in the first implementation plan.

## Porting Philosophy

The demo is a visual reference. The main app remains the functional source of truth.

Port styling, layout patterns, spacing, responsive behavior, card treatments, visual hierarchy, and the calmer Intuitive Wrld design mood. Do not port static demo behavior over real live calculations. Do not replace real URL state, calculation utilities, tab behavior, or tests with demo architecture.

The first implementation should make the dashboard feel warmer, more readable, and more premium while preserving the shape of the current product surface.

## Scope Guard

In scope:

- Visual design tokens.
- Mobile-first CSS layout approach.
- Dashboard visual polish.
- Top-level shell and header polish.
- Birth data form visual polish.
- Daily Overview sky lane polish.
- Birth Chart visual polish.
- Human Design visual polish.
- Life Path visual polish.
- Accuracy and disclaimer styling polish.
- E2E and manual responsive checks.

Out of scope:

- `PresentationCarousel`.
- Guided presentation overlays.
- Modal slide journeys.
- New routes.
- New route architecture.
- New page system.
- External APIs.
- Gemini API.
- Auth.
- Saved accounts.
- Full Moon Phase page.
- Daily Alignment full tab unless separately approved.
- Static demo data replacing live app data.
- Deployment changes.
- Dependency additions.

## Demo-To-Main Mapping

| Demo file | Main app target | Port guidance |
| --- | --- | --- |
| `demo/src/index.css` | `src/style.css` | Use as visual-token and layout inspiration only. Do not import wholesale. |
| `demo/src/components/archetype/Layout.tsx` | `src/components/archetype/ArchetypeDashboardShell.tsx` | Use shell spacing, warmth, and premium framing ideas without changing tab architecture. |
| `demo/src/components/archetype/TopNav.tsx` | `ArchetypeDashboardShell` future inspiration | Do not add route navigation in the first port unless Britton approves a navigation change later. |
| `demo/src/components/archetype/DashboardPage.tsx` | `DailyOverviewCard`, `DailyAlignmentPreview`, `MoonPhaseWidget`, App overview tab | Port dashboard visual hierarchy while preserving live Daily Alignment, Moon Phase, birth data, and `dailyDate`. |
| `demo/src/components/archetype/BirthChartPage.tsx` | `AstrologyTab`, `BirthChartMetrics`, `BirthChartSynthesis` | Port page/card rhythm, not static placements or demo content. |
| `demo/src/components/archetype/HumanDesignPage.tsx` | `HumanDesignTab` | Port scan-friendly layout while preserving MVP boundary honesty and current calculations. |
| `demo/src/components/archetype/LifePathPage.tsx` | `LifePathTab` | Port visual hierarchy while preserving date-only numerology calculation. |
| `demo/src/components/archetype/AboutPage.tsx` | Deferred | Do not port unless the real app receives an approved About or Methodology surface. |
| `demo/src/components/archetype/AccuracyDisclaimer.tsx` | `src/components/archetype/AccuracyDisclaimer.tsx` | Polish style only; preserve real disclaimer semantics. |
| `demo/src/components/archetype/PresentationCarousel.tsx` | Later optional phase only | Skip for now. Do not include in first implementation. |
| `demo/src/data/astrologyData.ts` | None for first port | Do not replace live astrology calculations with static data. |
| `demo/src/data/archetypeData.ts` | None for first port | Reference copy tone only if approved; do not replace real product data. |
| `demo/src/hooks/useBirthData.ts` | `src/lib/archetype/useBirthData.ts` | Do not replace URL-aware real birth data handling with demo localStorage-only behavior. |
| `demo/src/types.ts` | Existing main app types | Do not add type churn unless a later increment needs it. |

## Increment 0.2 Audit Notes

Audit status: complete for planning purposes. No implementation has started.

The demo and main app are structurally different in ways that should guide the first port:

- The demo is page-routed and route-card driven; the real app is tab-driven through `ArchetypeDashboardShell`.
- The demo starts major sections with `PresentationCarousel`; the real app should not port guided journeys in the first pass.
- The demo uses `motion/react`; the real app should not add motion or animation dependencies for this visual port.
- The demo imports static `CURRENT_ALIGNMENTS`, `MOON_DATA`, `DAILY_OVERVIEW`, `ASTROLOGY_SLIDES`, `HUMAN_DESIGN_SLIDES`, and `LIFE_PATH_SLIDES`; the real app must keep live calculation utilities and current interpretation data.
- The demo uses `react-router-dom` links in top navigation and dashboard route cards; the real app should keep `dashboardTab` and `birthChartSection` URL state instead of adding routes.
- The demo uses Tailwind theme tokens and component classes; the real app uses `src/style.css` class-based styling, so tokens need to be translated into existing CSS conventions.

### Layout And Navigation Findings

Demo `Layout.tsx` and `TopNav.tsx` offer useful visual ideas:

- Sticky glass navigation.
- Warm cream page background.
- Compact brand lockup.
- Rounded segmented desktop nav.
- Mobile menu with large tap targets.
- Footer with disclaimer area.
- Wide centered content with generous spacing.

Main-app mapping:

- Borrow the warm shell, spacing, and tab treatment for `ArchetypeDashboardShell`.
- Keep the existing tab list as the navigation model.
- Do not add the demo route links.
- Do not add mobile menu behavior unless Britton later approves a navigation rethink.
- Treat footer/disclaimer ideas cautiously because the real app already mounts `AccuracyDisclaimer` in functional contexts.

### Dashboard Findings

Demo `DashboardPage.tsx` offers useful visual ideas:

- Hero-style identity/profile section.
- Two-column daily sky lane on wider screens.
- Soft glass cards for Daily Frequency and Lunar Rhythm.
- Signal tiles and route-card rhythm.
- Deep teal and amber accent alternation.

Main-app mapping:

- Map identity/profile ideas to `DailyOverviewCard` and the existing `BirthDataForm`, not to a new static profile card.
- Map Daily Frequency to `DailyAlignmentPreview`.
- Map Lunar Rhythm to `MoonPhaseWidget`.
- Map Tactical Alignments to the existing live `calculateDailyAlignment` output.
- Do not port route cards to `/birthchart`, `/humandesign`, `/lifepath`, or `/about`; the main app already has tabs.
- Do not port `Refresh Ephemeris` unless it becomes a real action later.

### Birth Chart Findings

Demo `BirthChartPage.tsx` offers useful visual ideas:

- Strong section header with a small pill label.
- Main content plus sidebar rhythm on desktop.
- Primary placement card grouping.
- Aspect/pattern cards with a vertical accent rail.
- Small chips for house/element context.

Main-app mapping:

- Map outer page rhythm to `AstrologyTab`.
- Map placement and metric card treatments to `BirthChartMetrics`.
- Map synthesis and aspect/pattern card treatments to `BirthChartSynthesis`.
- Preserve the real internal sections: Start Here, Chart Pattern, Core Self, Inner Drives, Life Areas, Inner Dynamics, and Whole Reading.
- Do not port the demo's static Capricorn/Pisces/Aries examples.
- Do not port the demo's Replay Analysis button or carousel state.

### Human Design Findings

Demo `HumanDesignPage.tsx` offers useful visual ideas:

- Two-card summary for Type/Strategy and Authority.
- Center grid with defined/open visual states.
- Channel cards with clear numeric emphasis.
- Sidebar profile and incarnation-cross style presentation.

Main-app mapping:

- Map summary cards to the real Type / Strategy, Authority / Cue, and Profile / Lines outputs in `HumanDesignTab`.
- Map center visual states to the real `foundation.centers` output.
- Map channel card language to the real `foundation.channels` output.
- Preserve the MVP Boundary and final-engine pending copy.
- Do not port static Generator, Emotional, 4/6, or Incarnation Cross examples.
- Do not fake BodyGraph mechanics or final Human Design derivations.

### Life Path Findings

Demo `LifePathPage.tsx` offers useful visual ideas:

- Large number hero.
- Centered max-width rhythm.
- Strengths and challenge cards.
- Practice callout styling.

Main-app mapping:

- Map the large-number hero to `LifePathTab` while preserving date-only calculation.
- Map strengths/practices visual grouping to current `lifePathProfiles` output.
- Keep the live `BirthDateInput` in the Life Path tab.
- Preserve the birth time disclaimer and date-only calculation boundary.
- Do not port static Life Path 7 content.
- Do not add extra numerology systems.

### About And Carousel Findings

Demo `AboutPage.tsx` and `PresentationCarousel.tsx` are deferred:

- No About page or route should be added in the first port.
- No PresentationCarousel should be ported in the first port.
- No guided overlays or modal slide journeys should be added.
- Later optional review can decide whether methodology content belongs in a tab, route, footer note, or help surface.

### Token Translation Findings

Candidate demo tokens to translate later, after permission:

- `brand-bg` cream to an existing or new CSS variable in `src/style.css`.
- `brand-primary` deep teal to the real app primary color scale.
- `brand-secondary` amber/terracotta to the real app accent scale.
- `glass-card` to a real app panel/card class treatment.
- `glass-nav` to the tab shell/header area, not route navigation.
- Rounded card radii should be softened if the current product surface needs denser dashboard readability.
- External Google font imports should not be added unless Britton explicitly approves.

### 0.2 Conclusion

Every demo component now has a main-app target or an explicit deferral. The first implementation should begin with token extraction planning only, then request permission before touching `src/style.css`.

## Increment 1.1 Token Extraction Notes

Audit status: complete for planning purposes. No CSS has been edited.

The real app already uses several of the desired demo colors directly in `src/style.css`:

- Page cream: `#f4f0e8`
- Deep teal primary: `#1d5964`
- Terracotta/brown accent: `#7d5740`
- Ink text: `#172126`
- Body text: `#4b5660`
- Muted text: `#59636c`
- Warm panel: `#fffaf1`
- Soft borders: `rgba(23, 33, 38, 0.1-0.18)`
- Warm shadow: `0 24px 70px rgba(43, 37, 30, 0.12)`

The demo defines similar ideas as Tailwind theme tokens:

- `--color-brand-bg: #f4f0e8`
- `--color-brand-primary: #1d5964`
- `--color-brand-secondary: #d97706`
- `--color-brand-accent: #e5e0d4`
- `.glass-card`
- `.glass-nav`
- `.btn-primary`
- `.btn-secondary`

The safest first implementation is to introduce real-app CSS custom properties that alias the already-used values, then migrate component styles incrementally. This avoids changing the entire app at once and gives later increments stable names to use.

### Proposed Token Names

Use `--iw-*` tokens for Intuitive Wrld visual language. This keeps them distinct from browser defaults and avoids pretending the app has a larger design-system package.

Color tokens:

- `--iw-bg-page: #f4f0e8`
- `--iw-bg-panel: #fffaf1`
- `--iw-bg-panel-soft: rgba(255, 250, 241, 0.78)`
- `--iw-bg-glass: rgba(255, 255, 255, 0.44)`
- `--iw-ink: #172126`
- `--iw-text: #4b5660`
- `--iw-muted: #59636c`
- `--iw-primary: #1d5964`
- `--iw-primary-soft: rgba(29, 89, 100, 0.12)`
- `--iw-accent: #7d5740`
- `--iw-accent-warm: #d97706`
- `--iw-accent-soft: rgba(125, 87, 64, 0.12)`
- `--iw-border: rgba(23, 33, 38, 0.12)`
- `--iw-border-strong: rgba(23, 33, 38, 0.18)`
- `--iw-white-border: rgba(255, 255, 255, 0.6)`

Surface and shadow tokens:

- `--iw-radius-xs: 6px`
- `--iw-radius-sm: 8px`
- `--iw-radius-md: 12px`
- `--iw-radius-lg: 16px`
- `--iw-radius-xl: 24px`
- `--iw-radius-2xl: 32px`
- `--iw-shadow-panel: 0 24px 70px rgba(43, 37, 30, 0.12)`
- `--iw-shadow-card: 0 18px 48px rgba(43, 37, 30, 0.10)`
- `--iw-shadow-soft: 0 10px 30px rgba(43, 37, 30, 0.08)`
- `--iw-focus-ring: 0 0 0 3px rgba(29, 89, 100, 0.16)`

Spacing tokens:

- `--iw-space-1: 4px`
- `--iw-space-2: 8px`
- `--iw-space-3: 12px`
- `--iw-space-4: 16px`
- `--iw-space-5: 20px`
- `--iw-space-6: 24px`
- `--iw-space-8: 32px`
- `--iw-space-10: 40px`

Layout tokens:

- `--iw-shell-max: 1180px`
- `--iw-readable-max: 720px`
- `--iw-sidebar-width: 340px`
- `--iw-tap-target: 44px`

Typography tokens:

- Keep the existing system font stack for now.
- Do not add demo Google font imports unless Britton explicitly approves.
- Do not add negative letter spacing.
- Keep uppercase label letter spacing at `0` unless a specific existing class already relies on a wider treatment.

### Token Mapping To Existing CSS

Initial migration candidates:

| Existing value/use | Planned token | First safe use |
| --- | --- | --- |
| `#f4f0e8` page background | `--iw-bg-page` | `.dashboard-shell`, `:root` background |
| `#fffaf1` panel background | `--iw-bg-panel` | `.status-panel`, `.birth-form`, `.dashboard-panel` |
| `#172126` headings | `--iw-ink` | `h1`, `h2`, inputs, card headings |
| `#4b5660` body copy | `--iw-text` | `.lede`, labels, tab copy |
| `#59636c` muted labels | `--iw-muted` | status, small metadata, helper text |
| `#1d5964` primary | `--iw-primary` | active tabs, focus states, resolved place text |
| `#7d5740` current accent | `--iw-accent` | eyebrows, place resolution |
| `#d97706` demo warm accent | `--iw-accent-warm` | later amber/terracotta accents after visual review |
| `rgba(23, 33, 38, 0.12)` borders | `--iw-border` | panels, tabs, cards |
| `0 24px 70px rgba(43, 37, 30, 0.12)` | `--iw-shadow-panel` | existing panel shadow |
| `8px` panel radius | `--iw-radius-sm` | current panels first, larger radius later per increment |

### Component-Class Strategy

Do not introduce many new utility classes in the first CSS change. Prefer a small foundation:

- Root `--iw-*` variables.
- Optional `.iw-glass-panel` only if it reduces duplicated panel styling.
- Optional `.iw-pill-label` only if it maps cleanly to existing `.eyebrow` / `.overview-kicker`.
- Optional `.iw-card-grid` only if multiple components need the same responsive behavior.

Keep existing class names such as `.dashboard-shell`, `.dashboard-panel`, `.birth-form`, `.daily-overview-card`, `.chart-section`, `.placement-card`, `.activation-card`, and `.life-path-hero`. The first CSS implementation should make those classes consume tokens, not replace them.

### Mobile-First Token Guidance

The first implementation should add tokens that help mobile layout without changing every component:

- Use `--iw-tap-target: 44px` for buttons and input minimum heights where needed.
- Use smaller mobile shell padding first, then scale up at existing media queries.
- Use `max-width: 100%` and `min-width: 0` fixes locally when overflow is found.
- Avoid hover-only visual states; hover may enhance but cannot be required.
- Respect `env(safe-area-inset-*)` only where fixed/sticky shell spacing needs it.

### Token Extraction Boundaries

Do not do these in Increment 1.2 without further approval:

- Do not import demo `index.css`.
- Do not add Tailwind.
- Do not add `@theme`.
- Do not add Google font imports.
- Do not add `motion/react`.
- Do not add route-nav classes from `TopNav`.
- Do not replace all CSS values in one pass.
- Do not change component markup unless needed by a later increment.
- Do not restyle `PresentationCarousel`.

### 1.1 Conclusion

The token plan can proceed safely as a variable-first CSS foundation. The next implementation increment should touch only `src/style.css`, add the `--iw-*` variables, and migrate a small number of existing repeated values to prove the tokens without broad visual churn.

## Phase 0: Plan And Diff Audit

### Increment 0.1: Create port plan document

Goal: create the master plan only.

Files likely touched:

- `_blueprints/archetype-dashboard/current/demo-design-port-master-plan.md`

Implementation notes:

- Docs-only.
- Explain why the demo will be ported as design language, not as app architecture.
- State that `PresentationCarousel` is intentionally skipped.
- Do not edit source components.
- Do not edit CSS.
- Do not edit tests.

Manual checks:

- Confirm docs-only diff.
- Confirm no source code changed.
- Confirm plan has phases and small increments.

Expected output:

- Complete master plan document.

Debug path:

- If blueprint location is unclear, inspect `_blueprints/INDEX.md` and `_blueprints/archetype-dashboard/_schema/blueprint-frontmatter.schema.md`.

Rollback:

- Remove `_blueprints/archetype-dashboard/current/demo-design-port-master-plan.md`.

Permission gate:

- Stop and ask Britton before any implementation.

### Increment 0.2: Audit demo-to-main mapping

Goal: map demo files to main app equivalents before editing code.

Files likely touched:

- Plan doc only.

Implementation notes:

- Keep the mapping table current.
- Confirm each demo component has a main-app target or is explicitly deferred.
- Keep `PresentationCarousel` explicitly deferred.
- Confirm no code changed.

Manual checks:

- Confirm each demo component has a main-app target or a deferral note.
- Confirm no code changed.

Expected output:

- Clear mapping table in the plan.

Rollback:

- Revert doc edits.

Permission gate:

- Ask Britton before CSS token extraction.

## Phase 1: Design Token And CSS Foundation

### Increment 1.1: Extract safe visual tokens from demo

Goal: prepare a small token plan before touching CSS.

Files likely touched:

- `_blueprints/archetype-dashboard/current/demo-design-port-master-plan.md`

Implementation notes:

- Plan token mapping for background cream, deep teal primary, terracotta or amber accent, stone text colors, soft glass cards, radius scale, shadow scale, mobile spacing scale, and section/card classes.
- Compare against existing `src/style.css` conventions.
- Prefer adapting existing variables over adding duplicates.
- Do not add external font imports unless separately approved.

Manual checks:

- Confirm no code change.
- Confirm token names fit existing `src/style.css` conventions.

Expected output:

- Token migration notes.

Debug path:

- If `src/style.css` already has similar variables, plan to adapt existing variables rather than adding duplicates.

Rollback:

- Revert plan edits.

Permission gate:

- Ask Britton before editing `src/style.css`.

### Increment 1.2: Add mobile-first base design tokens

Goal: update `src/style.css` with safe token additions only.

Files likely touched:

- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts` only if layout assertions need no behavior changes

Implementation notes:

- Add root variables or class variables without rewriting every component.
- Preserve existing class names.
- Add mobile-first helpers only if reusable.
- Do not restyle every page yet.
- Do not import demo CSS wholesale.
- Do not add dependencies.
- Do not add external font imports unless explicitly approved.
- Avoid breaking current dark or glass styles if they are still relied on.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open `/` at about 390px width.
- Confirm no horizontal overflow.

Expected output:

- New design tokens are available.
- No visible regressions.

Debug path:

- If broad CSS changes break pages, revert and reduce scope to variable-only changes.

Rollback:

- Revert `src/style.css` token additions.

Permission gate:

- Ask Britton before shell/dashboard polish.

## Phase 2: Shell And Dashboard Visual Port

### Increment 2.1: Shell/header polish

Goal: bring the demo's premium shell feeling into the main dashboard shell without changing routing.

Files likely touched:

- `src/components/archetype/ArchetypeDashboardShell.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts` only if necessary

Implementation notes:

- Keep current tab architecture.
- Do not add demo routes.
- Do not add the demo `TopNav` route system yet.
- Polish header, tab navigation, spacing, and page shell.
- Start mobile-first.
- Keep existing `dashboardTab` URL behavior.
- Preserve comfortable tap targets and avoid hover-only interactions.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open `/`.
- Switch dashboard tabs.
- Confirm `dashboardTab` URL behavior still works.
- Check 390px mobile width for no overflow.

Expected output:

- Main app shell looks closer to the demo but still works like the real app.

Debug path:

- If tabs become cramped on mobile, use a wrap or scroll-safe layout without horizontal page overflow.

Rollback:

- Revert shell and CSS changes.

Permission gate:

- Ask Britton before Daily Overview port.

### Increment 2.2: Daily Overview mobile-first visual polish

Goal: port the demo dashboard card language into the real Daily Overview while preserving live functionality.

Files likely touched:

- `src/components/archetype/DailyOverviewCard.tsx`
- `src/components/archetype/DailyAlignmentPreview.tsx`
- `src/components/archetype/MoonPhaseWidget.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Preserve live Daily Alignment calculation.
- Preserve live Moon Phase calculation.
- Preserve `dailyDate` behavior.
- Preserve birth data behavior.
- Do not replace with demo static `CURRENT_ALIGNMENTS`.
- Polish birth profile/status card, daily sky lane, Moon Phase card, Daily Alignment preview, and signal tiles.
- Keep the dashboard scannable on mobile.
- Do not add fake future widgets.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open `/`.
- Open `/?dailyDate=2026-05-19`.
- Confirm Moon Phase still renders.
- Confirm Daily Alignment still renders.
- Confirm birth data still updates.
- Check widths 360px, 390px, 414px, and 430px.
- Confirm no horizontal overflow.

Expected output:

- Dashboard feels like the updated demo, but all real live modules still work.

Debug path:

- If `DailyOverviewCard` becomes too large, split presentational wrappers into small components.
- If the moon visual breaks, keep existing component behavior and adjust only container styling.

Rollback:

- Revert changed components and CSS for this increment only.

Permission gate:

- Ask Britton before Birth Chart visual port.

## Phase 3: Birth Chart Visual Port

### Increment 3.1: Birth Chart overview and section nav polish

Goal: apply demo visual style to Birth Chart outer structure while preserving all chart logic.

Files likely touched:

- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Preserve internal Birth Chart sections: Start Here, Chart Pattern, Core Self, Inner Drives, Life Areas, Inner Dynamics, and Whole Reading.
- Preserve `birthChartSection` URL behavior.
- Preserve Section link and Copy link behavior.
- Do not add a chart wheel.
- Do not port demo static placements.
- Do not change `calculateAstrology` logic.
- Prefer layout/class changes over copy changes.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open Birth Chart tab.
- Click internal sections.
- Confirm URL updates.
- Confirm section links still work.
- Check mobile no-overflow.

Expected output:

- Birth Chart structure feels more premium and mobile-first without logic regressions.

Debug path:

- If strict text tests fail from copy-only changes, avoid changing copy unless needed.

Rollback:

- Revert `AstrologyTab` and CSS changes.

Permission gate:

- Ask Britton before deeper Birth Chart card polish.

### Increment 3.2: Birth Chart card system polish

Goal: polish chart cards using demo visual language.

Files likely touched:

- `src/components/archetype/BirthChartMetrics.tsx`
- `src/components/archetype/BirthChartSynthesis.tsx`
- `src/components/archetype/AstrologyTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Keep all existing content.
- Improve visual hierarchy, card grouping, spacing, chips, and mobile stacking.
- Do not reduce current interpretive depth.
- Do not reintroduce vague or overly technical language.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Check Chart Pattern, Core Self, Inner Drives, Life Areas, Inner Dynamics, and Whole Reading.
- Check 390px mobile width.
- Confirm no horizontal overflow.

Expected output:

- Birth Chart feels closer to demo while keeping current depth.

Debug path:

- If a section becomes too visually heavy, reduce decoration before reducing content.

Rollback:

- Revert Birth Chart card CSS/component changes.

Permission gate:

- Ask Britton before Human Design polish.

## Phase 4: Human Design Visual Port

### Increment 4.1: Human Design scan/layout polish

Goal: bring demo polish into Human Design while preserving MVP boundary honesty.

Files likely touched:

- `src/components/archetype/HumanDesignTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Preserve MVP Foundation Snapshot.
- Preserve Type / Strategy, Authority / Cue, and Profile / Lines.
- Preserve gate, center, and channel sections.
- Preserve final-engine boundary language.
- Do not fake final BodyGraph mechanics.
- Do not use demo static data to replace current MVP foundation.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open Human Design tab with birth data.
- Confirm MVP Boundary remains visible.
- Confirm mobile scan test still passes.
- Confirm no horizontal overflow.

Expected output:

- Human Design is easier to scan and more premium.

Debug path:

- If cards feel too long on mobile, improve collapsible or stacked layout only if it does not hide required information.

Rollback:

- Revert `HumanDesignTab` and CSS changes.

Permission gate:

- Ask Britton before Life Path polish.

## Phase 5: Life Path Visual Port

### Increment 5.1: Life Path card polish

Goal: bring demo visual polish into Life Path while preserving current calculation behavior.

Files likely touched:

- `src/components/archetype/LifePathTab.tsx`
- `src/style.css`
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Preserve date-only calculation.
- Preserve birth time disclaimer.
- Preserve calculation math and profile interpretation.
- Do not add extra numerology systems.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Open Life Path tab.
- Change birth date and confirm Life Path changes.
- Check mobile no-overflow.

Expected output:

- Life Path feels consistent with the new design system.

Debug path:

- If layout feels thin, add visual hierarchy, not fake content.

Rollback:

- Revert `LifePathTab` and CSS changes.

Permission gate:

- Ask Britton before final responsive pass.

## Phase 6: Responsive QA And Cross-App Consistency

### Increment 6.1: iOS/Android mobile scan pass

Goal: make the whole app feel native and clean on phone sizes.

Files likely touched:

- `src/style.css`
- Specific components only if layout issues are found
- `tests/e2e/archetype-dashboard.spec.ts`

Implementation notes:

- Check 360px, 375px, 390px, 414px, 430px, 768px, 1024px, and 1440px.
- Fix tap target issues.
- Fix input overflow.
- Fix card overflow.
- Fix tab overflow.
- Fix too-small text.
- Avoid hover-only interactions.
- Respect iOS Safari safe-area spacing where relevant.
- Prevent Android Chrome layout bleed.
- Make desktop feel polished after mobile is stable.

Manual checks:

- `npm run build`
- `npm run test:e2e`
- Manual browser responsive checks.
- Confirm no horizontal overflow on every tab.

Expected output:

- App is mobile-first and responsive across iOS and Android-like widths.

Debug path:

- Use temporary browser screenshots only if needed.
- If page-level overflow exists, inspect the widest child and fix the component locally.

Rollback:

- Revert only responsive fixes that introduced regressions.

Permission gate:

- Ask Britton before documentation closeout.

### Increment 6.2: E2E/responsive test hardening

Goal: lock the ported design against obvious layout regressions.

Files likely touched:

- `tests/e2e/archetype-dashboard.spec.ts`
- `playwright.config.ts` only if already necessary

Implementation notes:

- Add or update tests for dashboard no-overflow mobile, Birth Chart no-overflow mobile, Human Design no-overflow mobile, Life Path no-overflow mobile, fixed `dailyDate` dashboard behavior, and `birthChartSection` deep-link behavior.
- Do not overtest pixel-perfect styling.
- Keep tests behavior-focused and layout-regression-focused.

Manual checks:

- `npm run build`
- `npm run test:e2e`

Expected output:

- Existing functionality remains locked while visual port lands.

Debug path:

- If tests become flaky from animation, prefer reduced-motion or test-friendly waits over removing visual polish.

Rollback:

- Revert test additions.

Permission gate:

- Ask Britton before closeout docs.

## Phase 7: Documentation And Closeout

### Increment 7.1: Blueprint/runbook update

Goal: document the completed port and responsive checks.

Files likely touched:

- `_blueprints/INDEX.md`
- `_blueprints/archetype-dashboard/runbooks/manual-checks.md`
- `_blueprints/archetype-dashboard/history/demo-design-port-closeout.md`

Implementation notes:

- Only mark complete behavior that actually shipped.
- Mention `PresentationCarousel` was intentionally skipped.
- Mention no new routes were added.
- Mention real calculations were preserved.
- Document actual responsive widths checked.

Manual checks:

- Confirm docs match actual behavior.
- Confirm no claims about unbuilt features.

Expected output:

- Closeout receipt and updated manual checks.

Debug path:

- If implementation differed from plan, document actual final scope.

Rollback:

- Revert docs additions.

Permission gate:

- Ask Britton before considering `PresentationCarousel` or route-page architecture.

## Phase 8: Later Optional Work, Not First Port

### Increment 8.1: PresentationCarousel later review

Goal: evaluate whether guided slide journeys should be ported later.

Files likely touched later:

- None for now.

Scope:

- Do not implement now.
- Do not include in first port.
- Later, decide whether the real app needs guided journeys, and whether they should be inline cards, modal tours, or section-specific explainers.

Permission gate:

- Requires explicit Britton approval after the first visual port is complete.

### Increment 8.2: About route/page later review

Goal: evaluate whether the real app should gain an About/Methodology route or tab.

Files likely touched later:

- None for now.

Scope:

- Do not implement now.
- Do not add new routes in the first port.
- Later, plan this separately if approved.

Permission gate:

- Requires explicit Britton approval before adding route or tab architecture.

## Implementation Notes

- Start from phone layout first, then scale up.
- Preserve current component contracts and calculation utilities.
- Preserve current tests unless a selector needs a no-behavior-change adjustment.
- Prefer small component and CSS changes over broad rewrites.
- Use the demo for visual rhythm and warmth, not for static data or app architecture.
- Do not copy demo data into the main app.
- Do not change `calculateAstrology`, `calculateDailyAlignment`, `calculateMoonPhase`, `calculateHumanDesign`, or `calculateLifePath` for design-only increments.
- Do not change deployment.
- Do not add dependencies.

## Manual Check Matrix

Run these checks during implementation increments, scaled to the files touched:

- `npm run build`
- `npm run test:e2e`
- Open `/`.
- Open `/?dailyDate=2026-05-19`.
- Verify `dashboardTab` deep links.
- Verify `birthChartSection` deep links.
- Verify birth data URL state.
- Verify birth place metadata remains intact.
- Verify Daily Alignment renders from live calculations.
- Verify Moon Phase renders from live calculations.
- Verify Birth Chart sections render from live calculations.
- Verify Human Design MVP boundary language remains visible.
- Verify Life Path updates when birth date changes.
- Check widths 360px, 375px, 390px, 414px, 430px, 768px, 1024px, and 1440px.
- Confirm no horizontal overflow.
- Confirm no clipped cards.
- Confirm no tiny unreadable text.
- Confirm no hover-only interactions.
- Confirm comfortable tap targets.
- Confirm inputs are easy to tap and read.

## Expected Outputs

The first full port should produce:

- Warmer premium visual design.
- Mobile-first shell and dashboard layout.
- More readable cards and spacing.
- Better dashboard, Birth Chart, Human Design, and Life Path scan behavior.
- Preserved live calculations.
- Preserved URL state.
- Preserved tests.
- No new routes.
- No `PresentationCarousel`.
- No guided overlays or modal journeys.
- No static demo data replacing real app logic.

## Debug Paths

- If the visual token pass causes broad regressions, revert to variable-only changes.
- If mobile tabs overflow, fix tab containment or wrapping locally rather than changing routes.
- If a card causes page overflow, identify the widest child and fix that component.
- If copy-sensitive tests fail, prefer keeping copy stable during visual increments.
- If animation causes flaky tests, use reduced-motion handling or stable waits.
- If the demo suggests a feature the main app does not have, defer it rather than faking it.
- If an implementation increment wants new routes, stop and ask Britton.
- If an implementation increment wants `PresentationCarousel`, stop and ask Britton.

## Rollback Notes

Each increment should be independently revertible:

- Phase 1 can roll back token/CSS additions.
- Phase 2 can roll back shell/dashboard component and CSS changes.
- Phase 3 can roll back Birth Chart visual changes.
- Phase 4 can roll back Human Design visual changes.
- Phase 5 can roll back Life Path visual changes.
- Phase 6 can roll back responsive/test hardening changes.
- Phase 7 can roll back documentation closeout changes.

Avoid shared rewrites that make incremental rollback difficult.

## Permission Gates

Stop and ask Britton before:

- Editing `src/style.css`.
- Editing app source components.
- Editing tests.
- Adding routes.
- Adding dependencies.
- Adding external font imports.
- Changing calculation utilities.
- Changing birth data handling.
- Changing URL state semantics.
- Adding `PresentationCarousel`.
- Adding guided presentation overlays.
- Adding modal slide journeys.
- Touching deployment.

## Final Closeout Criteria

The visual port is complete only when:

- The main app keeps its current dashboard/tab architecture.
- No new routes were added.
- `PresentationCarousel` was not ported.
- No guided overlays or modal slide journeys were added.
- Live Daily Alignment and Moon Phase still render.
- Birth Chart, Human Design, and Life Path still use real app calculations.
- Birth data and URL state behavior remain stable.
- Playwright tests pass.
- Manual responsive checks pass at 360px, 375px, 390px, 414px, 430px, 768px, 1024px, and 1440px.
- There is no horizontal overflow.
- Cards and inputs are not clipped.
- The dashboard feels like a working product surface, not a generic landing page.
- Closeout documentation states the actual shipped scope and notes that `PresentationCarousel` was intentionally skipped.
