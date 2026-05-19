import type {
  DailyTransitAspect,
  DailyTransitBody,
  DailyTransitPlacement,
} from './calculateDailyAlignment'
import type { MoonPhaseCalculation } from './calculateMoonPhase'

export type DailyAlignmentInterpretation = {
  strongestTheme: string
  energyTone: string
  agencyCue: string
}

type DailyAlignmentInterpretationInput = {
  moonPhase: MoonPhaseCalculation
  strongestAspects: DailyTransitAspect[]
  transits: DailyTransitPlacement[]
}

const bodyThemes = {
  Sun: 'identity, energy, and conscious direction',
  Moon: 'emotional needs, habits, and self-protection',
  Mercury: 'thinking, language, decisions, and perspective',
  Venus: 'values, relationships, care, and receptivity',
  Mars: 'action, boundaries, desire, and direct effort',
  Jupiter: 'growth, trust, perspective, and meaning',
  Saturn: 'structure, responsibility, limits, and maturity',
} as const satisfies Record<DailyTransitBody, string>

const aspectLanguage = {
  Conjunction: {
    theme: 'Combined Focus',
    action: 'separate the two needs, then choose one next step that respects both',
    tone:
      'Today is a useful prompt for noticing two drives that may be working as one. Treat the overlap as information, not an identity.',
  },
  Opposition: {
    theme: 'Healthy Tension',
    action: 'name what each side is protecting before choosing the next responsible move',
    tone:
      'Today is a useful prompt for noticing tension between two valid needs. The growth move is to stay with both long enough to respond with maturity.',
  },
  Square: {
    theme: 'Skill Practice',
    action: 'treat pressure as a place to practice one concrete skill',
    tone:
      'Today is a useful prompt for turning pressure into practice. Slow the problem down until it becomes one skill you can actually build.',
  },
  Trine: {
    theme: 'Useful Ease',
    action: 'use what feels easier to build one thing that matters',
    tone:
      'Today is a useful prompt for noticing what already has momentum. Use the ease on purpose so it becomes progress, not passive comfort.',
  },
  Sextile: {
    theme: 'Practical Opening',
    action: 'take one small values-aligned action and watch what you learn',
    tone:
      'Today is a useful prompt for connecting two parts of life that can support each other. It becomes practical through action and feedback.',
  },
} as const satisfies Record<
  DailyTransitAspect['aspect'],
  { theme: string; action: string; tone: string }
>

const moonToneByDirection = {
  waxing: 'Good day to make progress through a small, visible step.',
  waning: 'Good day to simplify and keep what is still useful.',
  turning: 'Good day to pause, review, and choose the next responsible move.',
} as const satisfies Record<MoonPhaseCalculation['direction'], string>

function formatBodyPair([firstBody, secondBody]: DailyTransitAspect['bodies']) {
  return `${firstBody} and ${secondBody}`
}

function getBodyPairMeaning([firstBody, secondBody]: DailyTransitAspect['bodies']) {
  return `${bodyThemes[firstBody]} with ${bodyThemes[secondBody]}`
}

function findTransit(transits: DailyTransitPlacement[], body: DailyTransitBody) {
  return transits.find((transit) => transit.body === body)
}

function getPlacementContext(transits: DailyTransitPlacement[], aspect: DailyTransitAspect) {
  const [firstBody, secondBody] = aspect.bodies
  const firstTransit = findTransit(transits, firstBody)
  const secondTransit = findTransit(transits, secondBody)

  if (!firstTransit || !secondTransit) return ''

  return `${firstBody} in ${firstTransit.sign} and ${secondBody} in ${secondTransit.sign}`
}

function buildAspectInterpretation({
  moonPhase,
  strongestAspects,
  transits,
}: DailyAlignmentInterpretationInput): DailyAlignmentInterpretation | null {
  const strongestAspect = strongestAspects[0]

  if (!strongestAspect) return null

  const aspectCopy = aspectLanguage[strongestAspect.aspect]
  const bodyPair = formatBodyPair(strongestAspect.bodies)
  const bodyPairMeaning = getBodyPairMeaning(strongestAspect.bodies)
  const placementContext = getPlacementContext(transits, strongestAspect)
  const placementPhrase = placementContext ? ` In today's chart, this is shown by ${placementContext}.` : ''

  return {
    strongestTheme: `${aspectCopy.theme}: ${bodyPair} ${strongestAspect.aspect}`,
    energyTone: `${aspectCopy.tone} It connects ${bodyPairMeaning}.${placementPhrase} ${moonPhase.phaseName} context: ${moonToneByDirection[moonPhase.direction]}`,
    agencyCue: `Practice today: ${aspectCopy.action}. ${moonPhase.selfActualizationCue}`,
  }
}

function buildMoonOnlyInterpretation(
  moonPhase: MoonPhaseCalculation,
): DailyAlignmentInterpretation {
  return {
    strongestTheme: `Moon Phase Practice: ${moonPhase.phaseName}`,
    energyTone: `Today's clearest learning prompt is the ${moonPhase.phaseName}. ${moonPhase.summary} ${moonToneByDirection[moonPhase.direction]}`,
    agencyCue: `Practice today: ${moonPhase.selfActualizationCue}`,
  }
}

export function buildDailyAlignmentInterpretation(
  input: DailyAlignmentInterpretationInput,
): DailyAlignmentInterpretation {
  return buildAspectInterpretation(input) ?? buildMoonOnlyInterpretation(input.moonPhase)
}
