import { Body, Illumination, MoonPhase } from 'astronomy-engine'

export type MoonPhaseName =
  | 'New Moon'
  | 'Waxing Crescent'
  | 'First Quarter'
  | 'Waxing Gibbous'
  | 'Full Moon'
  | 'Waning Gibbous'
  | 'Third Quarter'
  | 'Waning Crescent'

export type MoonPhaseDirection = 'waxing' | 'waning' | 'turning'

export type MoonPhaseCalculation = {
  date: Date
  phaseAngle: number
  illuminationPercent: number
  phaseName: MoonPhaseName
  direction: MoonPhaseDirection
  visualKey: string
  summary: string
  selfActualizationCue: string
}

const phaseNames = [
  'New Moon',
  'Waxing Crescent',
  'First Quarter',
  'Waxing Gibbous',
  'Full Moon',
  'Waning Gibbous',
  'Third Quarter',
  'Waning Crescent',
] as const satisfies readonly MoonPhaseName[]

const summaries = {
  'New Moon': 'A quieter reset point for noticing what wants to begin.',
  'Waxing Crescent': 'Early momentum is forming, but it still needs care and patience.',
  'First Quarter': 'Choice and action become clearer when intention meets real conditions.',
  'Waxing Gibbous': 'Refinement matters now; adjust the plan before asking it to carry more.',
  'Full Moon': 'Something is illuminated enough to be witnessed with honesty.',
  'Waning Gibbous': 'Integration is the work; share, sort, and learn from what surfaced.',
  'Third Quarter': 'Release what no longer supports the direction you are choosing.',
  'Waning Crescent': 'Rest, simplify, and make room before the next beginning.',
} as const satisfies Record<MoonPhaseName, string>

const selfActualizationCues = {
  'New Moon': 'Choose one clean intention and keep it small enough to honor.',
  'Waxing Crescent': 'Take one practical step that proves your intention is real.',
  'First Quarter': 'Meet friction directly, then choose the next useful action.',
  'Waxing Gibbous': 'Improve one detail instead of trying to perfect the whole path.',
  'Full Moon': 'Name what is true without handing it control of your choices.',
  'Waning Gibbous': 'Turn insight into language, repair, or a grounded next practice.',
  'Third Quarter': 'Let one outdated expectation loosen its grip.',
  'Waning Crescent': 'Protect quiet time and notice what your system is ready to release.',
} as const satisfies Record<MoonPhaseName, string>

function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360
}

function assertValidDate(date: Date) {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('calculateMoonPhase requires a valid Date.')
  }
}

export function getMoonPhaseName(phaseAngle: number): MoonPhaseName {
  const normalizedAngle = normalizeDegrees(phaseAngle)
  const phaseIndex = Math.floor((normalizedAngle + 22.5) / 45) % phaseNames.length

  return phaseNames[phaseIndex]
}

export function getMoonPhaseDirection(phaseAngle: number): MoonPhaseDirection {
  const normalizedAngle = normalizeDegrees(phaseAngle)
  const distanceToTurningPoint = Math.min(
    normalizedAngle,
    Math.abs(normalizedAngle - 90),
    Math.abs(normalizedAngle - 180),
    Math.abs(normalizedAngle - 270),
    360 - normalizedAngle,
  )

  if (distanceToTurningPoint <= 2) return 'turning'
  return normalizedAngle > 0 && normalizedAngle < 180 ? 'waxing' : 'waning'
}

export function getMoonPhaseVisualKey(phaseName: MoonPhaseName) {
  return phaseName.toLowerCase().replace(/\s+/g, '-')
}

export function calculateMoonPhase(inputDate = new Date()): MoonPhaseCalculation {
  const date = new Date(inputDate.getTime())

  assertValidDate(date)

  // MoonPhase returns the Moon-Sun geocentric ecliptic longitude difference:
  // 0 = New Moon, 90 = First Quarter, 180 = Full Moon, 270 = Third Quarter.
  const phaseAngle = normalizeDegrees(MoonPhase(date))
  const illumination = Illumination(Body.Moon, date)
  const phaseName = getMoonPhaseName(phaseAngle)

  return {
    date,
    phaseAngle,
    illuminationPercent: Math.round(illumination.phase_fraction * 100),
    phaseName,
    direction: getMoonPhaseDirection(phaseAngle),
    visualKey: getMoonPhaseVisualKey(phaseName),
    summary: summaries[phaseName],
    selfActualizationCue: selfActualizationCues[phaseName],
  }
}
