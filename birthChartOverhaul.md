# Birth Chart Information + Basic Metrics Overhaul

Status date: May 19, 2026  
Owner: Britton  
Repo: `C:\Projects\intuitiveWrld`  
Target file: `birthChartOverhaul.md`  
Scope: Birth Chart tab only  
Primary surface: `src/components/archetype/AstrologyTab.tsx`  
Primary engine: `src/lib/archetype/calculateAstrology.ts`  
Do not start Human Design work in this plan.  
Do not redesign the full UI in this plan.  
Do not add a fancy chart wheel in this plan.  
Do not add presentation polish yet.  
Goal: make the Birth Chart page more robust, profound, digestible, data-backed, and self-actualization focused.

---

## 0. Why This Plan Exists

V1 is clean and closeout-ready. The app already has a working Archetype Dashboard with shared birth data, optional birth time, URL-backed date/time/place state, global birth-place search, Daily Overview, Live Astrology, Life Path, and Human Design MVP foundations.

The Birth Chart is no longer just static sample content. It currently calculates:

- Sun
- Moon
- Ascendant when exact birth time and resolved place exist
- Mercury
- Venus
- Mars
- Jupiter
- Saturn
- Whole-sign houses when Ascendant exists
- Major aspects

The next problem is not basic calculation. The next problem is interpretation depth and data readability.

Right now, users can see what is in the chart, but the page still needs to explain:

- what the chart is showing overall
- which elements dominate
- which modalities dominate
- what aspect types dominate
- where chart pressure or ease shows up
- what each layer means in a sequential order
- how the parts work together
- how the chart can support self-awareness and self-actualization
- how to avoid deterministic or new-age fluff

This overhaul turns the Birth Chart page into a structured reading system:

Data first.  
Meaning second.  
Synthesis last.

---

## 1. Current V1 Baseline

### Current engine strengths

`calculateAstrology.ts` already has the correct foundation:

- Returns `null` when no birth date exists.
- Uses a timezone-aware calculation date.
- Uses fallback time/timezone when needed.
- Calculates Sun and Moon.
- Calculates Mercury, Venus, Mars, Jupiter, and Saturn.
- Calculates Ascendant only when exact birth time and resolved place coordinates exist.
- Calculates whole-sign houses from Ascendant.
- Calculates major aspects across available placements.
- Tracks placement accuracy as calculated, estimated, or needs-time-place.

### Current UI strengths

`AstrologyTab.tsx` already renders a usable sequence:

1. Accuracy disclaimer.
2. Birth date required state.
3. Big Three.
4. Inner planet list.
5. Whole-sign house framework.
6. Major aspect patterns.
7. Pending state when deeper layers are unavailable.

This plan should extend that sequence instead of replacing it.

### Current gap

The existing interpretation is clean but too brief. Sign notes, house themes, and aspect notes are useful, but they do not yet create a deep reading.

The page should become more like a guided map:

- Here is your chart’s data pattern.
- Here is the strongest signature.
- Here is where your energy gathers.
- Here is where your tension lives.
- Here is how the chart asks you to grow.
- Here is how to work with it without treating it like fate.

---

## 2. Product Principles

### 2.1 Bare-bones first

The first overhaul should use simple CSS and existing component patterns.

Allowed:

- metric cards
- simple percentage bars
- small pill labels
- compact grids
- plain section headings
- short synthesis cards

Avoid for now:

- full chart wheel
- animated graphs
- complex charting libraries
- fancy dashboard polish
- heavy visual redesign
- unrelated Human Design improvements

### 2.2 Profound but digestible

Every interpretation should be deep enough to matter, but not so long that it becomes exhausting.

Use this reading rhythm:

1. What this placement/aspect means.
2. How it may show up psychologically.
3. The gift.
4. The shadow or growth edge.
5. A practical integration cue.

### 2.3 Symbolic, not deterministic

The Birth Chart should not tell users who they are forever.

Use language like:

- “This can point toward…”
- “This placement may describe…”
- “A useful growth question is…”
- “When integrated, this can become…”
- “When unconscious, this may show up as…”

Avoid language like:

- “You are always…”
- “You will…”
- “This proves…”
- “Your destiny is…”
- “This placement means you cannot…”

### 2.4 Self-actualization lens

The chart should help users understand their potential, patterns, choices, and growth edges.

Each major section should answer:

- What part of the person does this describe?
- What is the strength?
- What is the trap?
- What does maturity look like?
- What practice helps integrate it?

### 2.5 Sequential reading order

The Birth Chart should not feel like random fragments.

Use this order:

1. Accuracy and calculation basis.
2. Basic chart metrics.
3. Big Three.
4. Personal planets.
5. Growth planets.
6. House emphasis.
7. Aspect patterns.
8. Whole-chart synthesis.
9. Practical integration prompts.

---

## 3. Target User Experience

When a user opens the Birth Chart tab after entering birth data, they should see:

### Section 1: Birth Chart Accuracy

Keep the existing disclaimer.

It should clearly say what is exact, estimated, or waiting.

If birth time/place are missing:

- Sun, Moon, and planets can still calculate with date/time fallback.
- Ascendant is waiting.
- Houses are unavailable or provisional.
- Aspects exclude Ascendant until Ascendant exists.

If exact time and resolved place exist:

- Time-sensitive chart elements can be treated with more confidence.
- Interpretations remain reflective, not deterministic.

### Section 2: Basic Chart Snapshot

Add a new section near the top.

This should include simple metrics:

- Element Balance
  - Fire %
  - Earth %
  - Air %
  - Water %

- Modality Balance
  - Cardinal %
  - Fixed %
  - Mutable %

- Polarity Balance
  - Yang / expressive %
  - Yin / receptive %

- Aspect Mix
  - Conjunction %
  - Opposition %
  - Square %
  - Trine %
  - Sextile %

- Chart Emphasis
  - dominant element
  - dominant modality
  - dominant polarity
  - strongest aspect type
  - strongest house emphasis when houses are available

These should be shown as simple bars and stat cards, not fancy graphs.

### Section 3: Core Self

Big Three:

- Sun as conscious identity and life-force direction.
- Moon as emotional patterning and instinctive needs.
- Ascendant as life interface and first-move style.

Each card should eventually include:

- sign
- house if available
- accuracy
- core meaning
- gift
- shadow
- self-actualization cue

### Section 4: Personal Planets

Split the current inner planet list into better meaning groups.

Mercury:

- mind
- language
- learning
- decision style
- perception patterns

Venus:

- affection
- beauty
- bonding
- values
- receptivity

Mars:

- drive
- pursuit
- boundaries
- anger
- action style

Jupiter:

- growth
- faith
- expansion
- wisdom
- opportunity pattern

Saturn:

- structure
- maturity
- fear
- responsibility
- discipline
- long-term integrity

### Section 5: House Life Map

When houses are available, explain the houses as life arenas.

Each house should have:

- number
- sign
- theme
- plain-English life domain
- growth question
- practice cue

The page should not dump all houses as equal. It should identify house emphasis based on where calculated planets land.

### Section 6: Aspect Integration Map

Aspects should become the deepest part of the reading.

Each aspect should include:

- bodies involved
- aspect type
- orb
- theme
- plain-English meaning
- gift
- growth edge
- integration cue

Aspect types should be framed like this:

- Conjunction: fused energy, amplification, identity merge.
- Opposition: polarity, projection, relationship mirror, balancing path.
- Square: friction, pressure, skill-building, growth demand.
- Trine: natural ease, gift, flow, possible complacency.
- Sextile: available support, bridge, opportunity through action.

### Section 7: Whole-Chart Synthesis

Add a final digest section.

This section should summarize:

- dominant chart pattern
- strongest element and what it suggests
- strongest modality and what it suggests
- strongest aspect tone
- strongest life arena if houses are available
- main contradiction or growth tension
- self-actualization path
- three practical reflection prompts

Example structure:

```text
Your chart leans toward Air and Mutable patterns, which suggests a life organized around perception, movement, learning, adaptation, and pattern recognition. The growth edge is not gathering more perspectives forever, but choosing which insight becomes embodied action.
4. Data Model Additions
4.1 Add chart metrics to AstrologyCalculation

Update AstrologyCalculation in src/lib/archetype/calculateAstrology.ts.

Current shape:

export type AstrologyCalculation = {
  placements: CalculatedPlacement[]
  innerPlanets: CalculatedPlacement[]
  houses: ChartHouse[]
  aspects: ChartAspect[]
  calculatedAt: Date
  timeBasis: string
  hasAscendant: boolean
}

Target shape:

export type AstrologyCalculation = {
  placements: CalculatedPlacement[]
  innerPlanets: CalculatedPlacement[]
  houses: ChartHouse[]
  aspects: ChartAspect[]
  metrics: ChartMetrics
  synthesis: ChartSynthesis
  calculatedAt: Date
  timeBasis: string
  hasAscendant: boolean
}
4.2 Add ChartMetrics types

Add:

export type ChartMetricBucket = {
  label: string
  count: number
  percent: number
  note: string
}

export type ChartMetricGroup = {
  title: string
  description: string
  buckets: ChartMetricBucket[]
  dominant?: ChartMetricBucket
}

export type AspectMetricBucket = ChartMetricBucket & {
  aspect: string
}

export type ChartMetrics = {
  elements: ChartMetricGroup
  modalities: ChartMetricGroup
  polarities: ChartMetricGroup
  aspects: ChartMetricGroup
  dominantSignatures: Array<{
    label: string
    value: string
    note: string
  }>
}
4.3 Add ChartSynthesis type

Add:

export type ChartSynthesis = {
  headline: string
  overview: string
  dominantPattern: string
  growthEdge: string
  integrationPractice: string
  reflectionPrompts: string[]
}
4.4 Placement counting rules

For initial MVP metrics, count these placements:

Sun
Moon
Mercury
Venus
Mars
Jupiter
Saturn
Ascendant only if calculated

Do not count the Ascendant if it is waiting.

This keeps metrics honest when birth time/place are missing.

4.5 Optional weighting rule

Start unweighted.

Every counted placement equals one vote.

Do not add weighted scoring yet.

Future option:

Sun/Moon/Ascendant = 2 points
personal/growth planets = 1 point

But for this overhaul, keep it simple and transparent.

5. Basic Chart Metrics Logic
5.1 Element map

Add:

const elementBySign = {
  Aries: 'Fire',
  Taurus: 'Earth',
  Gemini: 'Air',
  Cancer: 'Water',
  Leo: 'Fire',
  Virgo: 'Earth',
  Libra: 'Air',
  Scorpio: 'Water',
  Sagittarius: 'Fire',
  Capricorn: 'Earth',
  Aquarius: 'Air',
  Pisces: 'Water',
} as const

Element notes:

Fire: instinct, vitality, courage, initiation, creative life-force.
Earth: embodiment, stability, craft, resources, practical reality.
Air: thought, language, social patterning, curiosity, perspective.
Water: emotion, memory, intuition, bonding, inner life.
5.2 Modality map

Add:

const modalityBySign = {
  Aries: 'Cardinal',
  Cancer: 'Cardinal',
  Libra: 'Cardinal',
  Capricorn: 'Cardinal',
  Taurus: 'Fixed',
  Leo: 'Fixed',
  Scorpio: 'Fixed',
  Aquarius: 'Fixed',
  Gemini: 'Mutable',
  Virgo: 'Mutable',
  Sagittarius: 'Mutable',
  Pisces: 'Mutable',
} as const

Modality notes:

Cardinal: initiation, movement, leadership, starting cycles.
Fixed: endurance, loyalty, concentration, stabilizing power.
Mutable: adaptation, translation, change, learning through movement.
5.3 Polarity map

Add:

const polarityBySign = {
  Aries: 'Yang',
  Gemini: 'Yang',
  Leo: 'Yang',
  Libra: 'Yang',
  Sagittarius: 'Yang',
  Aquarius: 'Yang',
  Taurus: 'Yin',
  Cancer: 'Yin',
  Virgo: 'Yin',
  Scorpio: 'Yin',
  Capricorn: 'Yin',
  Pisces: 'Yin',
} as const

Polarity notes:

Yang / expressive: outward movement, assertion, initiation, expression.
Yin / receptive: inward processing, receiving, stabilizing, sensing.
5.4 Aspect metrics

Count the existing aspects.

Buckets:

Conjunction
Opposition
Square
Trine
Sextile

Add notes:

Conjunction: amplification and fused instinct.
Opposition: polarity and mirror work.
Square: productive pressure and growth friction.
Trine: ease and natural gift.
Sextile: available bridge that needs participation.
5.5 Dominant signatures

Generate simple signatures:

Dominant Element
Dominant Modality
Dominant Polarity
Dominant Aspect Type
House Emphasis Available / Waiting

If tied, say “Mixed” or join labels:

Air + Water

Do not overstate dominance when counts are close.

6. Interpretation Content Model

Create a new interpretive layer so calculateAstrology.ts does not become bloated.

Recommended new file:

src/lib/archetype/astrologyInterpretation.ts

This file should contain:

sign interpretation dictionary
planet interpretation dictionary
element interpretation dictionary
modality interpretation dictionary
polarity interpretation dictionary
aspect interpretation dictionary
house interpretation dictionary
synthesis helper functions

Possible exports:

export function getPlacementInterpretation(body: string, sign: string): PlacementInterpretation
export function getHouseInterpretation(houseNumber: number, sign: string): HouseInterpretation
export function getAspectInterpretation(aspect: string, bodies: string): AspectInterpretation
export function buildChartSynthesis(metrics: ChartMetrics, aspects: ChartAspect[], hasAscendant: boolean): ChartSynthesis
PlacementInterpretation type
export type PlacementInterpretation = {
  title: string
  core: string
  gift: string
  shadow: string
  growthCue: string
}
AspectInterpretation type
export type AspectInterpretation = {
  title: string
  core: string
  gift: string
  shadow: string
  integrationCue: string
}
HouseInterpretation type
export type HouseInterpretation = {
  lifeDomain: string
  core: string
  growthQuestion: string
  practice: string
}
Tone requirements

The writing should be:

plain language
psychological
reflective
self-actualization focused
non-deterministic
not overly brief
not huge walls of text
no TikTok astrology voice
no fatalistic predictions
no “you are doomed because of this aspect” language
7. UI Additions
7.1 New component: BirthChartMetrics

Create:

src/components/archetype/BirthChartMetrics.tsx

Props:

type BirthChartMetricsProps = {
  metrics: ChartMetrics
}

Render:

section heading: Chart Snapshot
short intro sentence
metric groups for:
Element Balance
Modality Balance
Polarity Balance
Aspect Mix
dominant signatures row

Use plain CSS bars.

No charting library.

7.2 New component: ChartMetricBar

Create inside BirthChartMetrics.tsx or separate if needed:

type ChartMetricBarProps = {
  label: string
  percent: number
  count: number
  note: string
}

Render:

Fire 25%
[████------]
2 placements
Instinct, vitality, courage, initiation.

CSS:

width based on percent
no fancy animation
responsive stacking
readable on mobile
7.3 New component: BirthChartSynthesis

Create:

src/components/archetype/BirthChartSynthesis.tsx

Props:

type BirthChartSynthesisProps = {
  synthesis: ChartSynthesis
}

Render:

headline
overview
dominant pattern
growth edge
integration practice
reflection prompts
7.4 Update AstrologyTab order

Target order:

Accuracy disclaimer.
Birth date required state if no date.
Chart Snapshot.
Big Three.
Personal + Growth Planets.
Whole Sign House Framework.
Major Aspect Patterns.
Chart Synthesis.

Do not remove the current sections unless replacing them with stronger versions.

8. Interpretation Depth Upgrades
8.1 Big Three card upgrade

Each Big Three card should move from:

Sun
Gemini
Core identity expresses as: Curious, verbal...

To:

Sun in Gemini
Core identity expresses through curiosity, language, pattern recognition, and movement between ideas.

Gift:
You can name patterns quickly and keep life mentally alive.

Growth edge:
The mind may scatter when every possibility feels equally interesting.

Integration:
Choose one insight and make it real before chasing the next signal.

Keep it compact.

8.2 Personal planet card upgrade

For each planet, show:

body
sign
house if available
accuracy
“Function”
“Gift”
“Growth edge”
“Practice”

Example:

Mercury in Gemini
Function: how the mind organizes perception and language.
Gift: fast pattern recognition and flexible communication.
Growth edge: over-processing, fragmentation, or talking around the feeling.
Practice: write the idea in one sentence before expanding it.
8.3 Aspect card upgrade

Each aspect should stop being only generic.

Target:

Moon square Mars
Creative Friction
This aspect can describe tension between emotional need and direct action.

Gift:
Strong emotional fuel and the ability to act from instinct.

Growth edge:
Reacting before the feeling has been understood.

Integration:
Pause long enough to name the need, then choose the action.
Orb: 3.2 degrees

If body-specific interpretation is too much for first pass, use aspect-type interpretation plus body function labels.

Example:

const bodyFunctions = {
  Sun: 'identity and life direction',
  Moon: 'emotional needs and instinct',
  Mercury: 'mind and language',
  Venus: 'values and bonding',
  Mars: 'drive and boundaries',
  Jupiter: 'growth and faith',
  Saturn: 'structure and maturity',
  Ascendant: 'life interface and first move',
}

Then construct:

This pattern links emotional needs and drive/boundaries through creative friction.
8.4 Synthesis upgrade

The synthesis should be generated from metrics and aspects.

Do not use AI generation yet.

Use deterministic template logic.

Example:

function buildChartSynthesis(metrics, aspects, hasAscendant) {
  const element = metrics.elements.dominant?.label
  const modality = metrics.modalities.dominant?.label
  const aspect = metrics.aspects.dominant?.label

  return {
    headline: `${element} ${modality} chart pattern`,
    overview: `This chart leans toward ${element} and ${modality}, suggesting...`,
    dominantPattern: `The strongest repeated signal is...`,
    growthEdge: `The growth edge is...`,
    integrationPractice: `A useful practice is...`,
    reflectionPrompts: [...]
  }
}
9. File Plan
Likely new files
birthChartOverhaul.md
src/lib/archetype/astrologyInterpretation.ts
src/components/archetype/BirthChartMetrics.tsx
src/components/archetype/BirthChartSynthesis.tsx
_blueprints/archetype-dashboard/history/birth-chart-info-metrics-overhaul.md
Likely edited files
src/lib/archetype/calculateAstrology.ts
src/components/archetype/AstrologyTab.tsx
src/style.css
tests/e2e/archetype-dashboard.spec.ts
_blueprints/INDEX.md
_blueprints/archetype-dashboard/runbooks/manual-checks.md
Avoid touching
src/lib/archetype/calculateHumanDesign.ts
src/components/archetype/HumanDesignTab.tsx
src/components/archetype/LifePathTab.tsx
src/components/archetype/DailyOverviewCard.tsx

Only touch non-Birth-Chart files if a shared type or test truly requires it.

10. Phases and Increments
Phase 0 — Plan Capture
Increment 0.1 — Add Birth Chart Overhaul Plan

Goal: Add this file as birthChartOverhaul.md.

Files likely touched:

birthChartOverhaul.md

Implementation notes:

Add the plan exactly.
Do not modify app code.
Do not start implementation.
Do not edit Human Design.
Do not edit Life Path.

Manual checks:

Test-Path birthChartOverhaul.md
Get-Content birthChartOverhaul.md | Select-String "Birth Chart Information + Basic Metrics Overhaul"

Expected outputs:

birthChartOverhaul.md exists.
The file clearly scopes the work to Birth Chart only.
No code has changed.

Debug if failed:

If the file is missing, create it at repo root.
If Codex accidentally edits app code, revert those changes before continuing.

Rollback:

Remove-Item birthChartOverhaul.md

Next step:

Proceed to Phase 1 only after Britton approves implementation.
Phase 1 — Metrics Engine
Increment 1.1 — Add Chart Metrics Types

Goal: Extend the astrology calculation contract with chart metrics, without changing UI yet.

Files likely touched:

src/lib/archetype/calculateAstrology.ts

Implementation notes:

Add ChartMetricBucket.
Add ChartMetricGroup.
Add ChartMetrics.
Add ChartSynthesis.
Add metrics and synthesis to AstrologyCalculation.
Keep existing output stable.
Do not change rendering yet.

Manual checks:

npm run build

Expected outputs:

TypeScript passes.
No visible UI changes yet.
Existing E2E should still pass if run.

Debug if failed:

Check exported type names.
Check any missing metrics or synthesis return fields.
If the UI breaks, add temporary empty-safe defaults.

Rollback:

git checkout -- src/lib/archetype/calculateAstrology.ts

Next step:

Implement actual element, modality, polarity, and aspect metrics.
Increment 1.2 — Calculate Element, Modality, Polarity, and Aspect Metrics

Goal: Generate bare-bones chart statistics from calculated placements and aspects.

Files likely touched:

src/lib/archetype/calculateAstrology.ts

Implementation notes:

Add sign-to-element map.
Add sign-to-modality map.
Add sign-to-polarity map.
Count Sun, Moon, Mercury, Venus, Mars, Jupiter, Saturn.
Count Ascendant only when calculated.
Do not count Ascendant when it is waiting.
Convert counts into percentages.
Count aspect types from existing aspects.
Add dominant signatures.
Keep calculation deterministic.

Manual checks:

npm run build
npm run test:e2e

Expected outputs:

Build passes.
Existing Birth Chart tests still pass.
No visual chart metrics yet unless temporarily logged or inspected in code.

Debug if failed:

Check division by zero when no placements are available.
Check Waiting Ascendant is excluded.
Check sign maps cover all zodiac signs.
Check aspect labels match existing strings exactly.

Rollback:

git checkout -- src/lib/archetype/calculateAstrology.ts

Next step:

Add basic visual metric bars.
Phase 2 — Bare-Bones Metrics UI
Increment 2.1 — Add BirthChartMetrics Component

Goal: Render element, modality, polarity, and aspect metrics with simple bars.

Files likely touched:

src/components/archetype/BirthChartMetrics.tsx
src/style.css

Implementation notes:

Create a simple component.
Use CSS-only bars.
No chart library.
No fancy animation.
Keep mobile readable.
Include count and percentage.
Include short notes for each bucket.

Manual checks:

npm run build

Browser check:

Run dev server.
Enter birth date, exact time, and resolved birth place.
Open Birth Chart.
Confirm Chart Snapshot appears.
Confirm Element Balance appears.
Confirm Fire, Earth, Air, Water bars appear.
Confirm Modality Balance appears.
Confirm Cardinal, Fixed, Mutable bars appear.
Confirm Aspect Mix appears.

Expected outputs:

Chart Snapshot section renders.
Bars are readable.
No horizontal overflow on mobile.
No fancy UI introduced.

Debug if failed:

Check metrics exists before rendering.
Check percent values are numbers.
Check style class names match CSS.
If bars overflow, stack them vertically.

Rollback:

git checkout -- src/components/archetype/BirthChartMetrics.tsx src/style.css

Next step:

Mount the component in the Birth Chart tab.
Increment 2.2 — Mount Chart Snapshot in AstrologyTab

Goal: Place metrics immediately after the accuracy disclaimer and before Big Three.

Files likely touched:

src/components/archetype/AstrologyTab.tsx

Implementation notes:

Import BirthChartMetrics.
Render only when astrologyCalculation exists.
Place before Big Three.
Do not remove existing sections.

Manual checks:

npm run build
npm run test:e2e

Browser check:

Open Birth Chart with a valid birth date.
Confirm the order:
Birth Chart Accuracy
Chart Snapshot
Big Three
Inner Planet List
Houses
Aspects

Expected outputs:

Chart Snapshot is visible.
Existing Big Three and aspects still render.
E2E remains green.

Debug if failed:

Check import path.
Check component receives astrologyCalculation.metrics.
Check no rendering before date exists.

Rollback:

git checkout -- src/components/archetype/AstrologyTab.tsx

Next step:

Add deterministic synthesis data.
Phase 3 — Interpretation Content Model
Increment 3.1 — Add Astrology Interpretation Module

Goal: Move richer interpretation text into a dedicated module.

Files likely touched:

src/lib/archetype/astrologyInterpretation.ts
src/lib/archetype/calculateAstrology.ts

Implementation notes:

Add sign interpretation records.
Add planet function records.
Add element records.
Add modality records.
Add polarity records.
Add aspect type records.
Export helper functions.
Keep language psychological and grounded.
Avoid deterministic claims.

Manual checks:

npm run build

Expected outputs:

New module compiles.
No UI change required yet.
No Human Design files touched.

Debug if failed:

Check object keys satisfy sign/body/aspect types.
Avoid overly strict types if they slow progress.
Keep helper functions simple.

Rollback:

git checkout -- src/lib/archetype/astrologyInterpretation.ts src/lib/archetype/calculateAstrology.ts

Next step:

Use richer placement interpretation in Birth Chart cards.
Increment 3.2 — Upgrade Big Three and Planet Interpretations

Goal: Replace one-line notes with deeper but digestible placement readings.

Files likely touched:

src/lib/archetype/calculateAstrology.ts
src/lib/archetype/astrologyInterpretation.ts
src/components/archetype/AstrologyTab.tsx
src/style.css

Implementation notes:

Add interpretation fields to calculated placements.
Keep old note or map it into a richer object.
For each placement, show:
function/core
gift
growth edge
integration cue
Keep cards compact.
Do not write giant paragraphs.

Manual checks:

npm run build
npm run test:e2e

Browser check:

Open Birth Chart.
Confirm Sun, Moon, and Ascendant cards include more than a one-line note.
Confirm Mercury, Venus, Mars, Jupiter, and Saturn include function/gift/growth/practice language.
Confirm layout remains readable on mobile.

Expected outputs:

Birth Chart feels more profound.
It stays digestible.
Existing tests pass or are updated only for intended text changes.

Debug if failed:

If UI gets too crowded, use compact <dl> or small stacked text.
If tests fail because old text changed, update tests to check stable section labels instead of exact old notes.
If TypeScript complains about optional fields, provide defaults.

Rollback:

git checkout -- src/lib/archetype/calculateAstrology.ts src/lib/archetype/astrologyInterpretation.ts src/components/archetype/AstrologyTab.tsx src/style.css

Next step:

Upgrade aspect interpretations.
Phase 4 — Aspect Integration Map
Increment 4.1 — Add Body Function and Aspect Interpretation Helpers

Goal: Make aspects explain the relationship between drives, not just the geometric angle.

Files likely touched:

src/lib/archetype/astrologyInterpretation.ts
src/lib/archetype/calculateAstrology.ts

Implementation notes:

Add body function dictionary:
Sun: identity and life direction
Moon: emotional needs and instinct
Mercury: mind and language
Venus: values and bonding
Mars: drive and boundaries
Jupiter: growth and faith
Saturn: structure and maturity
Ascendant: life interface and first move
Add aspect type interpretation.
Combine body functions with aspect type.

Manual checks:

npm run build

Expected outputs:

Aspect objects can include richer interpretation fields.
Build passes.

Debug if failed:

Ensure aspect body labels parse consistently.
If parsing bodies string is brittle, store bodyA and bodyB separately in ChartAspect.

Rollback:

git checkout -- src/lib/archetype/astrologyInterpretation.ts src/lib/archetype/calculateAstrology.ts

Next step:

Render richer aspect cards.
Increment 4.2 — Render Aspect Integration Cards

Goal: Make the aspect section the “inner tension and integration” layer of the reading.

Files likely touched:

src/components/archetype/AstrologyTab.tsx
src/style.css
tests/e2e/archetype-dashboard.spec.ts

Implementation notes:

Keep Major Aspect Patterns heading.
Add subfields:
core meaning
gift
growth edge
integration cue
Keep orb visible.
Keep aspect type visible.
Avoid giant paragraphs.

Manual checks:

npm run build
npm run test:e2e

Browser check:

Open Birth Chart with a profile that has aspects.
Confirm each aspect card shows:
bodies
aspect type
orb
integration cue
Confirm text feels psychologically useful.

Expected outputs:

Aspect section becomes one of the strongest parts of the Birth Chart.
Existing aspect tests still pass or are updated intentionally.

Debug if failed:

If no aspects appear, verify aspect calculation still receives placements.
If text repeats too much, move repeated text into a compact heading and keep only body-specific phrase per card.

Rollback:

git checkout -- src/components/archetype/AstrologyTab.tsx src/style.css tests/e2e/archetype-dashboard.spec.ts

Next step:

Add final synthesis digest.
Phase 5 — Whole-Chart Synthesis
Increment 5.1 — Build Deterministic Chart Synthesis

Goal: Generate a final digest from metrics and aspects.

Files likely touched:

src/lib/archetype/astrologyInterpretation.ts
src/lib/archetype/calculateAstrology.ts

Implementation notes:

Add buildChartSynthesis.
Use dominant element, modality, polarity, and aspect type.
Mention if Ascendant/houses are unavailable.
Keep deterministic templates.
No AI generation.
No external API.

Manual checks:

npm run build

Expected outputs:

astrologyCalculation.synthesis exists.
Build passes.
Synthesis changes when chart metrics change.

Debug if failed:

Check dominant bucket handling.
Check ties.
Check empty aspects.
Check missing Ascendant.

Rollback:

git checkout -- src/lib/archetype/astrologyInterpretation.ts src/lib/archetype/calculateAstrology.ts

Next step:

Render synthesis component.
Increment 5.2 — Add BirthChartSynthesis Component

Goal: Render the final chart digest after aspects.

Files likely touched:

src/components/archetype/BirthChartSynthesis.tsx
src/components/archetype/AstrologyTab.tsx
src/style.css

Implementation notes:

Add final section after Major Aspect Patterns.
Heading: Whole-Chart Synthesis.
Include:
headline
overview
dominant pattern
growth edge
integration practice
reflection prompts
Keep it readable.

Manual checks:

npm run build
npm run test:e2e

Browser check:

Open Birth Chart.
Scroll after aspects.
Confirm Whole-Chart Synthesis appears.
Confirm it references dominant metrics.
Confirm it includes reflection prompts.

Expected outputs:

Birth Chart now ends with a useful digest instead of stopping at fragments.
Page feels more cohesive and profound.

Debug if failed:

Check import path.
Check synthesis exists on calculation.
If text is too long, cut each paragraph down.

Rollback:

git checkout -- src/components/archetype/BirthChartSynthesis.tsx src/components/archetype/AstrologyTab.tsx src/style.css

Next step:

Add regression coverage.
Phase 6 — Tests and Manual QA
Increment 6.1 — Add E2E Checks for Metrics and Synthesis

Goal: Prove the new Birth Chart layers render and vary without over-testing exact prose.

Files likely touched:

tests/e2e/archetype-dashboard.spec.ts

Implementation notes:

Add expectations for:
Chart Snapshot
Element Balance
Modality Balance
Polarity Balance
Aspect Mix
Whole-Chart Synthesis
Reflection Prompts
Avoid brittle exact full paragraph checks.
Keep existing variable astrology tests.

Manual checks:

npm run build
npm run test:e2e

Expected outputs:

E2E passes.
Tests prove metrics and synthesis exist.
Existing 7 tests may increase to 8 or more.

Debug if failed:

Use stable headings instead of fragile prose.
Ensure test profile includes birth time and place.
Ensure no horizontal overflow if mobile test touched.

Rollback:

git checkout -- tests/e2e/archetype-dashboard.spec.ts

Next step:

Update runbook and blueprint index.
Increment 6.2 — Update Manual Checks and Blueprint Index

Goal: Make the new Birth Chart layers trackable and manually verifiable.

Files likely touched:

_blueprints/INDEX.md
_blueprints/archetype-dashboard/runbooks/manual-checks.md
_blueprints/archetype-dashboard/history/birth-chart-info-metrics-overhaul.md

Implementation notes:

Add a history receipt.
Add manual checks for Chart Snapshot and Whole-Chart Synthesis.
Add index item:
Follow-up: Birth Chart information and basic metrics overhaul
Keep status accurate.

Manual checks:

npm run build
npm run test:e2e
Test-Path _blueprints\archetype-dashboard\history\birth-chart-info-metrics-overhaul.md

Expected outputs:

Build passes.
E2E passes.
History receipt exists.
Blueprint index mentions the overhaul.
Manual checks document tells future Codex what to verify.

Debug if failed:

Fix markdown path.
Confirm _blueprints file names match actual created doc.
If tests fail, fix implementation before marking receipt complete.

Rollback:

git checkout -- _blueprints/INDEX.md _blueprints/archetype-dashboard/runbooks/manual-checks.md
Remove-Item _blueprints\archetype-dashboard\history\birth-chart-info-metrics-overhaul.md

Next step:

Close out Birth Chart overhaul.
Phase 7 — Closeout
Increment 7.1 — Birth Chart Overhaul Closeout Review

Goal: Verify the Birth Chart is robust enough to pause before future UI polish or Human Design engine work.

Files likely touched:

_blueprints/archetype-dashboard/history/birth-chart-info-metrics-overhaul.md

Implementation notes:

Confirm metrics render.
Confirm deep interpretations render.
Confirm synthesis renders.
Confirm no Human Design implementation happened.
Confirm no fancy UI work happened.
Confirm no external API added.
Confirm no chart wheel added.

Manual checks:

npm run build
npm run test:e2e

Browser checks:

Plain / starts blank.
Birth Chart waits for date.
Date-only chart shows available metrics and explains missing time.
Time/place chart shows Ascendant and houses.
Chart Snapshot appears before Big Three.
Big Three has deeper interpretation.
Personal planets have deeper interpretation.
Aspects have integration cues.
Whole-Chart Synthesis appears at the end.
Mobile layout does not overflow.

Expected outputs:

Birth Chart moves from “calculated data display” to “robust interpretive reading system.”
The page remains bare-bones visually.
The page is much more useful without becoming fluffy.
V1 remains stable.

Rollback:

Revert the Birth Chart overhaul commit or restore touched files from Git.

Next recommended phase after closeout:

Choose one:

Human Design final engine research and implementation.
Birth Chart UI polish and chart wheel exploration.
Daily Overview synthesis upgrade using Birth Chart metrics.
Save/share chart report export.

Do not start any next phase without Britton’s approval.

11. Definition of Done

This overhaul is done when:

birthChartOverhaul.md exists.
npm run build passes.
npm run test:e2e passes.
Birth Chart renders Chart Snapshot.
Element percentages render.
Modality percentages render.
Polarity percentages render.
Aspect percentages render.
Dominant signatures render.
Big Three interpretations are deeper than one-line notes.
Personal/growth planet interpretations are deeper than one-line notes.
Aspect cards include integration cues.
Whole-Chart Synthesis renders.
Reflection prompts render.
Missing birth time remains handled honestly.
Ascendant and houses remain gated behind exact time and resolved place.
No Human Design files are changed unless unavoidable and justified.
No fancy UI redesign is introduced.
No external API is introduced.
No deterministic/fatalistic astrology claims are introduced.
Blueprint history and manual checks are updated.
12. Codex Operating Instructions

When executing this plan:

Work one increment at a time.
Do not skip manual checks.
Do not start Human Design.
Do not polish presentation beyond simple CSS needed for readability.
Keep the chart metrics bare-bones.
Keep interpretation profound but digestible.
Keep all claims reflective and non-deterministic.
Use deterministic code, not AI-generated runtime interpretation.
Update tests only when behavior intentionally changes.
Ask Britton before moving to the next phase.

---

## Phase 8: Readability, Internal Tabs, and Expanded Synthesis

Status date: May 19, 2026  
Scope: Birth Chart tab only

### Goal

Refine the working Birth Chart so it reads as organized sections instead of one long report. This phase does not restart the calculation engine, does not touch Human Design, does not add a chart wheel, and does not add an external API.

### Implemented direction

- Add internal Birth Chart tabs: Overview, Metrics, Core, Planets, Houses, Aspects, and Synthesis.
- Keep the outer dashboard tab system intact.
- Add a plain-language Overview section explaining how to read the chart, what depends on exact birth time/place, and why interpretation is symbolic rather than deterministic.
- Add short section intros for metrics, core placements, planets, houses, aspects, and synthesis.
- Keep existing metric, placement, planet, house, aspect, and synthesis cards, but move them into dedicated internal panels.
- Preserve honest missing-time handling: Ascendant and houses remain gated behind exact birth time plus resolved place.
- Expand Whole-Chart Synthesis into a structured reading with thesis, dominant pattern, life-processing style, gifts, overuse pattern, relationship mirror, direction signal, regulation cue, growth edge, integration path, practice, and reflection prompts.

### Verification target

- `npm run build`
- `npm run test:e2e`
- Manual browser check through Overview, Metrics, Core, Planets, Houses, Aspects, and Synthesis on a timed/place chart.
- Mobile check around 390px with no horizontal overflow.

---

## Phase 9: Overview Quick Navigation Polish

Status date: May 19, 2026  
Scope: Birth Chart tab only

### Goal

Make the Overview reading-order cards functional so the first screen helps users move through the chart instead of only describing the sections.

### Implemented direction

- Converted Overview section cards into accessible buttons.
- Each button opens the matching internal Birth Chart panel.
- Kept the same simple visual language.
- Added regression coverage for Overview-to-section navigation.

### Verification target

- `npm run build`
- `npm run test:e2e`
