import { Body, EclipticLongitude, SunPosition } from 'astronomy-engine'
import { fromZonedTime } from 'date-fns-tz'
import type { BirthData } from './birthData'
import {
  buildChartSynthesis,
  getAspectInterpretation,
  getPlacementInterpretation,
  type AspectInterpretation,
  type ChartSynthesis as BuiltChartSynthesis,
  type PlacementInterpretation,
} from './astrologyInterpretation'

type PlanetPlacement = {
  body: string
  sign: string
  house?: string
  note: string
  interpretation: PlacementInterpretation
}

type CalculatedPlacement = PlanetPlacement & {
  longitude?: number
  accuracy: 'calculated' | 'estimated' | 'needs-time-place'
}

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

export type ChartSynthesis = BuiltChartSynthesis

export type ChartHouse = {
  number: number
  sign: string
  theme: string
  note: string
}

export type ChartAspect = {
  bodies: string
  aspect: string
  orb: number
  theme: string
  note: string
  interpretation: AspectInterpretation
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

const signNotes = {
  Aries: 'Direct, initiating, and quick to move when life asks for courage.',
  Taurus: 'Steady, embodied, and oriented toward durable value.',
  Gemini: 'Curious, verbal, adaptive, and tuned for pattern recognition.',
  Cancer: 'Protective, memory-rich, and emotionally perceptive.',
  Leo: 'Expressive, creative, and strengthened by honest visibility.',
  Virgo: 'Precise, observant, and built for useful refinement.',
  Libra: 'Relational, aesthetic, and skilled at reading balance.',
  Scorpio: 'Intense, private, and drawn toward truth beneath the surface.',
  Sagittarius: 'Wide-seeing, exploratory, and hungry for meaning.',
  Capricorn: 'Structured, patient, and focused on long-range integrity.',
  Aquarius: 'System-aware, independent, and responsive to future patterns.',
  Pisces: 'Porous, imaginative, and guided by subtle emotional signals.',
} satisfies Record<(typeof zodiacSigns)[number], string>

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

const elementNotes = {
  Fire: 'Instinct, vitality, courage, initiation, and creative life-force.',
  Earth: 'Embodiment, stability, craft, resources, and practical reality.',
  Air: 'Thought, language, social patterning, curiosity, and perspective.',
  Water: 'Emotion, memory, intuition, bonding, and inner life.',
} as const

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

const modalityNotes = {
  Cardinal: 'Initiation, movement, leadership, and starting cycles.',
  Fixed: 'Endurance, loyalty, concentration, and stabilizing power.',
  Mutable: 'Adaptation, translation, change, and learning through movement.',
} as const

const polarityBySign = {
  Aries: 'Yang / expressive',
  Gemini: 'Yang / expressive',
  Leo: 'Yang / expressive',
  Libra: 'Yang / expressive',
  Sagittarius: 'Yang / expressive',
  Aquarius: 'Yang / expressive',
  Taurus: 'Yin / receptive',
  Cancer: 'Yin / receptive',
  Virgo: 'Yin / receptive',
  Scorpio: 'Yin / receptive',
  Capricorn: 'Yin / receptive',
  Pisces: 'Yin / receptive',
} as const

const polarityNotes = {
  'Yang / expressive': 'Outward movement, assertion, initiation, and expression.',
  'Yin / receptive': 'Inward processing, receiving, stabilizing, and sensing.',
} as const

const aspectNotes = {
  Conjunction: 'Amplification and fused instinct.',
  Opposition: 'Polarity and mirror work.',
  Square: 'Productive pressure and growth friction.',
  Trine: 'Ease and natural gift.',
  Sextile: 'Available bridge that needs participation.',
} as const

const houseThemes = [
  {
    theme: 'Self And Signal',
    note: 'How the profile enters the room, starts a cycle, and instinctively meets life.',
  },
  {
    theme: 'Value And Body',
    note: 'Money, energy, possessions, self-worth, and the practical rhythm of enough.',
  },
  {
    theme: 'Language And Learning',
    note: 'Communication style, local environment, siblings, study, and mental patterning.',
  },
  {
    theme: 'Roots And Shelter',
    note: 'Home, family imprint, private belonging, and the base of emotional safety.',
  },
  {
    theme: 'Creation And Pleasure',
    note: 'Play, romance, art, visibility, and the courage to make life feel alive.',
  },
  {
    theme: 'Ritual And Repair',
    note: 'Daily work, health, service, craft, and the systems that keep life coherent.',
  },
  {
    theme: 'Mirror And Bond',
    note: 'Partnerships, agreements, projection, and the art of meeting an equal other.',
  },
  {
    theme: 'Depth And Exchange',
    note: 'Shared resources, intimacy, grief, trust, and psychological transformation.',
  },
  {
    theme: 'Meaning And Range',
    note: 'Travel, belief, teaching, publishing, and the search for a larger frame.',
  },
  {
    theme: 'Calling And Structure',
    note: 'Public role, career, responsibility, authority, and durable achievement.',
  },
  {
    theme: 'Community And Future',
    note: 'Friendship, networks, collective intelligence, hopes, and long-range vision.',
  },
  {
    theme: 'Mystery And Release',
    note: 'Dreams, solitude, hidden patterns, spiritual digestion, and endings.',
  },
] as const

const majorAspects = [
  {
    aspect: 'Conjunction',
    angle: 0,
    orb: 8,
    theme: 'Merged Signal',
    note: 'These drives amplify one another and can feel like one combined instinct.',
  },
  {
    aspect: 'Opposition',
    angle: 180,
    orb: 8,
    theme: 'Living Polarity',
    note: 'These drives ask for dialogue, projection awareness, and a more conscious middle path.',
  },
  {
    aspect: 'Square',
    angle: 90,
    orb: 6,
    theme: 'Creative Friction',
    note: 'These drives create pressure that can become skill when handled directly.',
  },
  {
    aspect: 'Trine',
    angle: 120,
    orb: 6,
    theme: 'Natural Flow',
    note: 'These drives tend to cooperate easily and can become quiet strengths.',
  },
  {
    aspect: 'Sextile',
    angle: 60,
    orb: 4,
    theme: 'Available Bridge',
    note: 'These drives can support one another when the profile actively uses the connection.',
  },
] as const

function normalizeDegrees(value: number) {
  return ((value % 360) + 360) % 360
}

function signFromLongitude(longitude: number) {
  return zodiacSigns[Math.floor(normalizeDegrees(longitude) / 30)]
}

function signIndexFromSign(sign: string) {
  return zodiacSigns.findIndex((zodiacSign) => zodiacSign === sign)
}

function degreeWithinSign(longitude: number) {
  return normalizeDegrees(longitude) % 30
}

function getJulianDate(date: Date) {
  return date.getTime() / 86400000 + 2440587.5
}

function getAscendantLongitude(date: Date, latitude: number, longitude: number) {
  const julianDate = getJulianDate(date)
  const centuriesSinceJ2000 = (julianDate - 2451545) / 36525
  const greenwichSidereal = normalizeDegrees(
    280.46061837 +
      360.98564736629 * (julianDate - 2451545) +
      0.000387933 * centuriesSinceJ2000 ** 2 -
      centuriesSinceJ2000 ** 3 / 38710000,
  )
  const localSidereal = normalizeDegrees(greenwichSidereal + longitude) * (Math.PI / 180)
  const obliquity =
    (23.439291 - 0.0130042 * centuriesSinceJ2000) * (Math.PI / 180)
  const latitudeRadians = latitude * (Math.PI / 180)
  const rawAscendant =
    Math.atan2(
      -Math.cos(localSidereal),
      Math.sin(localSidereal) * Math.cos(obliquity) +
        Math.tan(latitudeRadians) * Math.sin(obliquity),
    ) *
    (180 / Math.PI)

  return normalizeDegrees(rawAscendant + 180)
}

function getCalculationDate(birthData: BirthData) {
  const time = birthData.time || '12:00'
  const timezone = birthData.placeDetails?.timezone || 'UTC'
  const localDateTime = `${birthData.date}T${time}:00`

  return {
    date: fromZonedTime(localDateTime, timezone),
    timezone,
    usedFallbackTime: !birthData.time,
    usedFallbackTimezone: !birthData.placeDetails,
  }
}

function createPlacement(
  body: string,
  longitude: number,
  notePrefix: string,
  accuracy: CalculatedPlacement['accuracy'],
): CalculatedPlacement {
  const sign = signFromLongitude(longitude)
  const degree = degreeWithinSign(longitude)

  return {
    body,
    sign,
    house: `${degree.toFixed(1)} degrees`,
    note: `${notePrefix} ${signNotes[sign]}`,
    interpretation: getPlacementInterpretation(body, sign),
    longitude,
    accuracy,
  }
}

function createWholeSignHouses(ascendantLongitude: number): ChartHouse[] {
  const ascendantSign = signFromLongitude(ascendantLongitude)
  const ascendantIndex = signIndexFromSign(ascendantSign)

  return houseThemes.map((house, index) => ({
    number: index + 1,
    sign: zodiacSigns[(ascendantIndex + index) % zodiacSigns.length],
    theme: house.theme,
    note: house.note,
  }))
}

function getAngularDistance(firstLongitude: number, secondLongitude: number) {
  const difference = Math.abs(normalizeDegrees(firstLongitude - secondLongitude))
  return difference > 180 ? 360 - difference : difference
}

function createMajorAspects(placements: CalculatedPlacement[]): ChartAspect[] {
  const aspectCandidates: ChartAspect[] = []
  const calculablePlacements = placements.filter(
    (placement) => typeof placement.longitude === 'number',
  )

  calculablePlacements.forEach((firstPlacement, firstIndex) => {
    calculablePlacements.slice(firstIndex + 1).forEach((secondPlacement) => {
      const distance = getAngularDistance(
        firstPlacement.longitude as number,
        secondPlacement.longitude as number,
      )
      const matchedAspect = majorAspects.find(
        (aspect) => Math.abs(distance - aspect.angle) <= aspect.orb,
      )

      if (!matchedAspect) return

      aspectCandidates.push({
        bodies: `${firstPlacement.body} - ${secondPlacement.body}`,
        aspect: matchedAspect.aspect,
        orb: Math.abs(distance - matchedAspect.angle),
        theme: matchedAspect.theme,
        note: matchedAspect.note,
        interpretation: getAspectInterpretation(
          matchedAspect.aspect,
          firstPlacement.body,
          secondPlacement.body,
        ),
      })
    })
  })

  return aspectCandidates.sort((first, second) => first.orb - second.orb).slice(0, 8)
}

function getDominantBuckets(buckets: ChartMetricBucket[]) {
  const highestCount = Math.max(...buckets.map((bucket) => bucket.count))

  if (highestCount === 0) return []

  return buckets.filter((bucket) => bucket.count === highestCount)
}

function getDominantLabel(buckets: ChartMetricBucket[]) {
  const dominantBuckets = getDominantBuckets(buckets)

  if (dominantBuckets.length === 0) return 'Waiting'
  if (dominantBuckets.length === buckets.length) return 'Mixed'

  return dominantBuckets.map((bucket) => bucket.label).join(' + ')
}

function createMetricGroup(
  title: string,
  description: string,
  labels: string[],
  counts: Record<string, number>,
  notes: Record<string, string>,
): ChartMetricGroup {
  const total = labels.reduce((sum, label) => sum + (counts[label] || 0), 0)
  const buckets = labels.map((label) => ({
    label,
    count: counts[label] || 0,
    percent: total === 0 ? 0 : Math.round(((counts[label] || 0) / total) * 100),
    note: notes[label],
  }))
  const dominantBuckets = getDominantBuckets(buckets)

  return {
    title,
    description,
    buckets,
    dominant:
      dominantBuckets.length === 1 && dominantBuckets[0].count > 0
        ? dominantBuckets[0]
        : undefined,
  }
}

function createChartMetrics(
  placements: CalculatedPlacement[],
  aspects: ChartAspect[],
  houses: ChartHouse[],
): ChartMetrics {
  const countedPlacements = placements.filter(
    (placement) =>
      placement.sign !== 'Waiting' &&
      placement.accuracy !== 'needs-time-place' &&
      zodiacSigns.includes(placement.sign as (typeof zodiacSigns)[number]),
  )
  const elementCounts: Record<string, number> = {}
  const modalityCounts: Record<string, number> = {}
  const polarityCounts: Record<string, number> = {}
  const aspectCounts: Record<string, number> = {}

  countedPlacements.forEach((placement) => {
    const sign = placement.sign as (typeof zodiacSigns)[number]
    const element = elementBySign[sign]
    const modality = modalityBySign[sign]
    const polarity = polarityBySign[sign]

    elementCounts[element] = (elementCounts[element] || 0) + 1
    modalityCounts[modality] = (modalityCounts[modality] || 0) + 1
    polarityCounts[polarity] = (polarityCounts[polarity] || 0) + 1
  })

  aspects.forEach((aspect) => {
    aspectCounts[aspect.aspect] = (aspectCounts[aspect.aspect] || 0) + 1
  })

  const elements = createMetricGroup(
    'Element Balance',
    'The temperament pattern across calculated planets and Ascendant when available.',
    ['Fire', 'Earth', 'Air', 'Water'],
    elementCounts,
    elementNotes,
  )
  const modalities = createMetricGroup(
    'Modality Balance',
    'How the chart starts, sustains, and adapts its energy.',
    ['Cardinal', 'Fixed', 'Mutable'],
    modalityCounts,
    modalityNotes,
  )
  const polarities = createMetricGroup(
    'Polarity Balance',
    'The expressive and receptive movement of the chart.',
    ['Yang / expressive', 'Yin / receptive'],
    polarityCounts,
    polarityNotes,
  )
  const aspectMetrics = createMetricGroup(
    'Aspect Mix',
    'The dominant relationship style between calculated chart factors.',
    ['Conjunction', 'Opposition', 'Square', 'Trine', 'Sextile'],
    aspectCounts,
    aspectNotes,
  )
  const dominantAspectLabel = getDominantLabel(aspectMetrics.buckets)
  const houseEmphasis =
    houses.length > 0
      ? 'Available through whole-sign houses'
      : 'Waiting for exact time and resolved place'

  return {
    elements,
    modalities,
    polarities,
    aspects: aspectMetrics,
    dominantSignatures: [
      {
        label: 'Dominant Element',
        value: getDominantLabel(elements.buckets),
        note: 'Shows where the chart gathers temperament and attention.',
      },
      {
        label: 'Dominant Modality',
        value: getDominantLabel(modalities.buckets),
        note: 'Shows how the chart tends to initiate, stabilize, or adapt.',
      },
      {
        label: 'Dominant Polarity',
        value: getDominantLabel(polarities.buckets),
        note: 'Shows whether the chart leans more outward or inward.',
      },
      {
        label: 'Dominant Aspect Type',
        value: dominantAspectLabel,
        note:
          dominantAspectLabel === 'Waiting'
            ? 'Major aspects will appear when the calculated placements form close patterns.'
            : 'Shows the strongest repeated relationship between chart factors.',
      },
      {
        label: 'House Emphasis',
        value: houseEmphasis,
        note: 'Life arenas become more specific when Ascendant and houses are calculated.',
      },
    ],
  }
}

const innerPlanetBodies = [
  {
    body: 'Mercury',
    astronomyBody: Body.Mercury,
    notePrefix: 'Thinking and language move through:',
  },
  {
    body: 'Venus',
    astronomyBody: Body.Venus,
    notePrefix: 'Attachment, taste, and receiving move through:',
  },
  {
    body: 'Mars',
    astronomyBody: Body.Mars,
    notePrefix: 'Action and desire move through:',
  },
  {
    body: 'Jupiter',
    astronomyBody: Body.Jupiter,
    notePrefix: 'Growth and trust move through:',
  },
  {
    body: 'Saturn',
    astronomyBody: Body.Saturn,
    notePrefix: 'Structure and maturity move through:',
  },
] as const

export function calculateAstrology(birthData: BirthData): AstrologyCalculation | null {
  if (!birthData.date) return null

  const { date, timezone, usedFallbackTime, usedFallbackTimezone } =
    getCalculationDate(birthData)
  const placementAccuracy =
    usedFallbackTime || usedFallbackTimezone ? 'estimated' : 'calculated'
  const sunLongitude = SunPosition(date).elon
  const moonLongitude = EclipticLongitude(Body.Moon, date)
  const placements: CalculatedPlacement[] = [
    createPlacement('Sun', sunLongitude, 'Core identity expresses as:', placementAccuracy),
    createPlacement('Moon', moonLongitude, 'Emotional patterning expresses as:', placementAccuracy),
  ]
  let houses: ChartHouse[] = []
  const innerPlanets = innerPlanetBodies.map((planet) =>
    createPlacement(
      planet.body,
      EclipticLongitude(planet.astronomyBody, date),
      planet.notePrefix,
      placementAccuracy,
    ),
  )
  const aspectPlacements = [...placements, ...innerPlanets]
  const canCalculateAscendant = Boolean(
    birthData.time &&
      birthData.placeDetails &&
      Number.isFinite(birthData.placeDetails.latitude) &&
      Number.isFinite(birthData.placeDetails.longitude),
  )

  if (canCalculateAscendant && birthData.placeDetails) {
    const ascendantLongitude = getAscendantLongitude(
      date,
      birthData.placeDetails.latitude,
      birthData.placeDetails.longitude,
    )

    placements.push(
      createPlacement(
        'Ascendant',
        ascendantLongitude,
        'First-impression style expresses as:',
        'calculated',
      ),
    )
    houses = createWholeSignHouses(ascendantLongitude)
    aspectPlacements.push(placements[placements.length - 1])
  } else {
    placements.push({
      body: 'Ascendant',
      sign: 'Waiting',
      note: 'Enter an exact birth time and select a resolved birth place to calculate the Ascendant.',
      interpretation: getPlacementInterpretation('Ascendant', 'Waiting'),
      accuracy: 'needs-time-place',
    })
  }

  const aspects = createMajorAspects(aspectPlacements)
  const metrics = createChartMetrics(placements, aspects, houses)

  return {
    placements,
    innerPlanets,
    houses,
    aspects,
    metrics,
    synthesis: buildChartSynthesis(metrics, canCalculateAscendant, aspects),
    calculatedAt: date,
    timeBasis: `${birthData.time || '12:00'} ${timezone}`,
    hasAscendant: canCalculateAscendant,
  }
}
