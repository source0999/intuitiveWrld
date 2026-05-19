import { Body, Ecliptic, EclipticGeoMoon, GeoVector, SunPosition } from 'astronomy-engine'
import { calculateMoonPhase, type MoonPhaseCalculation } from './calculateMoonPhase'
import { buildDailyAlignmentInterpretation } from './dailyAlignmentInterpretation'

export type DailyTransitBody =
  | 'Sun'
  | 'Moon'
  | 'Mercury'
  | 'Venus'
  | 'Mars'
  | 'Jupiter'
  | 'Saturn'

export type DailyTransitPlacement = {
  body: DailyTransitBody
  sign: ZodiacSign
  longitude: number
  degree: number
}

export type DailyTransitAspectName =
  | 'Conjunction'
  | 'Opposition'
  | 'Square'
  | 'Trine'
  | 'Sextile'

export type DailyTransitAspect = {
  bodies: [DailyTransitBody, DailyTransitBody]
  aspect: DailyTransitAspectName
  angle: number
  orb: number
  theme: string
  note: string
}

export type DailyAlignmentCalculation = {
  date: Date
  moonPhase: MoonPhaseCalculation
  transits: DailyTransitPlacement[]
  strongestAspects: DailyTransitAspect[]
  strongestTheme: string
  energyTone: string
  agencyCue: string
}

const zodiacSigns = [
  'Aries',
  'Taurus',
  'Gemini',
  'Cancer',
  'Leo',
  'Virgo',
  'Libra',
  'Scorpio',
  'Sagittarius',
  'Capricorn',
  'Aquarius',
  'Pisces',
] as const

export type ZodiacSign = (typeof zodiacSigns)[number]

const transitBodies = [
  { body: 'Sun', astronomyBody: Body.Sun },
  { body: 'Moon', astronomyBody: Body.Moon },
  { body: 'Mercury', astronomyBody: Body.Mercury },
  { body: 'Venus', astronomyBody: Body.Venus },
  { body: 'Mars', astronomyBody: Body.Mars },
  { body: 'Jupiter', astronomyBody: Body.Jupiter },
  { body: 'Saturn', astronomyBody: Body.Saturn },
] as const satisfies readonly { body: DailyTransitBody; astronomyBody: Body }[]

const majorAspects = [
  {
    aspect: 'Conjunction',
    angle: 0,
    orb: 8,
    theme: 'Merged Signal',
    note: 'Two sky factors are occupying similar symbolic territory.',
  },
  {
    aspect: 'Opposition',
    angle: 180,
    orb: 8,
    theme: 'Living Polarity',
    note: 'Two sky factors are emphasizing a visible tension or mirror.',
  },
  {
    aspect: 'Square',
    angle: 90,
    orb: 6,
    theme: 'Creative Friction',
    note: 'Two sky factors are forming a pressure point that asks for skill.',
  },
  {
    aspect: 'Trine',
    angle: 120,
    orb: 6,
    theme: 'Natural Flow',
    note: 'Two sky factors are moving with easier symbolic cooperation.',
  },
  {
    aspect: 'Sextile',
    angle: 60,
    orb: 4,
    theme: 'Available Bridge',
    note: 'Two sky factors are offering support that becomes useful through participation.',
  },
] as const satisfies readonly {
  aspect: DailyTransitAspectName
  angle: number
  orb: number
  theme: string
  note: string
}[]

function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360
}

function assertValidDate(date: Date) {
  if (Number.isNaN(date.getTime())) {
    throw new RangeError('calculateDailyAlignment requires a valid Date.')
  }
}

function signFromLongitude(longitude: number): ZodiacSign {
  return zodiacSigns[Math.floor(normalizeDegrees(longitude) / 30)]
}

function degreeWithinSign(longitude: number) {
  return normalizeDegrees(longitude) % 30
}

function getGeocentricLongitude(body: Body, date: Date) {
  if (body === Body.Sun) return SunPosition(date).elon
  if (body === Body.Moon) return EclipticGeoMoon(date).lon

  const vector = GeoVector(body, date, true)
  const ecliptic = Ecliptic(vector)

  return ecliptic.elon
}

function getAngularDistance(firstLongitude: number, secondLongitude: number) {
  const difference = Math.abs(normalizeDegrees(firstLongitude - secondLongitude))
  return difference > 180 ? 360 - difference : difference
}

function createTransitPlacement(
  body: DailyTransitBody,
  longitude: number,
): DailyTransitPlacement {
  const normalizedLongitude = normalizeDegrees(longitude)

  return {
    body,
    sign: signFromLongitude(normalizedLongitude),
    longitude: normalizedLongitude,
    degree: degreeWithinSign(normalizedLongitude),
  }
}

function createTransitPlacements(date: Date) {
  return transitBodies.map((transitBody) =>
    createTransitPlacement(
      transitBody.body,
      getGeocentricLongitude(transitBody.astronomyBody, date),
    ),
  )
}

function createDailyTransitAspects(transits: DailyTransitPlacement[]) {
  const aspectCandidates: DailyTransitAspect[] = []

  transits.forEach((firstTransit, firstIndex) => {
    transits.slice(firstIndex + 1).forEach((secondTransit) => {
      const distance = getAngularDistance(firstTransit.longitude, secondTransit.longitude)
      const matchedAspect = majorAspects.find(
        (aspect) => Math.abs(distance - aspect.angle) <= aspect.orb,
      )

      if (!matchedAspect) return

      aspectCandidates.push({
        bodies: [firstTransit.body, secondTransit.body],
        aspect: matchedAspect.aspect,
        angle: matchedAspect.angle,
        orb: Number(Math.abs(distance - matchedAspect.angle).toFixed(2)),
        theme: matchedAspect.theme,
        note: matchedAspect.note,
      })
    })
  })

  return aspectCandidates.sort((first, second) => first.orb - second.orb).slice(0, 3)
}

export function calculateDailyAlignment(inputDate = new Date()): DailyAlignmentCalculation {
  const date = new Date(inputDate.getTime())

  assertValidDate(date)

  const moonPhase = calculateMoonPhase(date)
  const transits = createTransitPlacements(date)
  const strongestAspects = createDailyTransitAspects(transits)
  const interpretation = buildDailyAlignmentInterpretation({
    moonPhase,
    transits,
    strongestAspects,
  })

  return {
    date,
    moonPhase,
    transits,
    strongestAspects,
    strongestTheme: interpretation.strongestTheme,
    energyTone: interpretation.energyTone,
    agencyCue: interpretation.agencyCue,
  }
}
