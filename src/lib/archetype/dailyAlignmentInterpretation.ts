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
  Sun: 'identity, vitality, and conscious direction',
  Moon: 'emotion, memory, instinct, and inner safety',
  Mercury: 'thought, language, decisions, and perception',
  Venus: 'values, connection, affection, and receptivity',
  Mars: 'action, boundaries, desire, and direct movement',
  Jupiter: 'growth, trust, perspective, and meaning',
  Saturn: 'structure, responsibility, limits, and maturity',
} as const satisfies Record<DailyTransitBody, string>

const aspectLanguage = {
  Conjunction: {
    theme: 'Merged Signal',
    action: 'name the combined energy before letting it run the day',
    tone:
      'Today may highlight two drives moving through the same doorway. That can feel concentrated, useful, or loud depending on how consciously it is handled.',
  },
  Opposition: {
    theme: 'Living Polarity',
    action: 'hold both sides long enough to choose a mature middle path',
    tone:
      'Today may highlight a mirror: two valid needs asking not to be reduced into an either/or story.',
  },
  Square: {
    theme: 'Creative Friction',
    action: 'treat pressure as a place to practice one concrete skill',
    tone:
      'Today may highlight friction that becomes useful when it is slowed down and handled directly.',
  },
  Trine: {
    theme: 'Natural Flow',
    action: 'use the ease on purpose instead of letting it stay passive',
    tone:
      'Today may highlight an easier current of support. The invitation is to participate, not drift.',
  },
  Sextile: {
    theme: 'Available Bridge',
    action: 'take one small step that lets the supportive pattern become real',
    tone:
      'Today may highlight a quiet bridge between two parts of life. It works best when you meet it with action.',
  },
} as const satisfies Record<
  DailyTransitAspect['aspect'],
  { theme: string; action: string; tone: string }
>

const moonToneByDirection = {
  waxing: 'Build gently and let the next step be smaller than the whole vision.',
  waning: 'Release what has already taught you what it came to teach.',
  turning: 'Pause at the threshold before deciding what the next movement asks from you.',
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
  const placementPhrase = placementContext ? ` ${placementContext} gives this a current sky signature.` : ''

  return {
    strongestTheme: `${aspectCopy.theme}: ${bodyPair} ${strongestAspect.aspect}`,
    energyTone: `${aspectCopy.tone} The pattern links ${bodyPairMeaning}.${placementPhrase} The ${moonPhase.phaseName} adds this cue: ${moonToneByDirection[moonPhase.direction]}`,
    agencyCue: `Notice the pattern, then choose your response: ${aspectCopy.action}. ${moonPhase.selfActualizationCue}`,
  }
}

function buildMoonOnlyInterpretation(
  moonPhase: MoonPhaseCalculation,
): DailyAlignmentInterpretation {
  return {
    strongestTheme: `Moon Phase Context: ${moonPhase.phaseName}`,
    energyTone: `Today's clearest signal is the ${moonPhase.phaseName}. ${moonPhase.summary} ${moonToneByDirection[moonPhase.direction]}`,
    agencyCue: `Notice the pattern, then choose your response: ${moonPhase.selfActualizationCue}`,
  }
}

export function buildDailyAlignmentInterpretation(
  input: DailyAlignmentInterpretationInput,
): DailyAlignmentInterpretation {
  return buildAspectInterpretation(input) ?? buildMoonOnlyInterpretation(input.moonPhase)
}
