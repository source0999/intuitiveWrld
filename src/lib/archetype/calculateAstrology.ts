import { Body, Ecliptic, EclipticGeoMoon, GeoVector, SunPosition } from 'astronomy-engine'
import { fromZonedTime } from 'date-fns-tz'
import type { BirthData } from './birthData'
import {
  buildChartSynthesis,
  getAspectInterpretation,
  getBodyDriveSummary,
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
  meaning: string
  whyItMatters: string
  practice: string
}

export type ChartAspect = {
  bodies: string
  aspect: string
  orb: number
  theme: string
  note: string
  firstBody: string
  secondBody: string
  firstDrive: string
  secondDrive: string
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
  Aries: 'Direct, initiating, and quick to test life through action; it teaches courage with timing.',
  Taurus: 'Steady, embodied, and oriented toward durable value; it teaches patience without stagnation.',
  Gemini: 'Curious, verbal, adaptive, and tuned for pattern recognition; it teaches clarity through language.',
  Cancer: 'Protective, memory-rich, and emotionally perceptive; it teaches care with boundaries.',
  Leo: 'Expressive, creative, and strengthened by honest visibility; it teaches presence without performance.',
  Virgo: 'Precise, observant, and built for useful refinement; it teaches improvement without self-erasure.',
  Libra: 'Relational, aesthetic, and skilled at reading balance; it teaches harmony that includes the self.',
  Scorpio: 'Intense, private, and drawn toward truth beneath the surface; it teaches depth without control.',
  Sagittarius: 'Wide-seeing, exploratory, and hungry for meaning; it teaches freedom through lived wisdom.',
  Capricorn: 'Structured, patient, and focused on long-range integrity; it teaches ambition with emotional honesty.',
  Aquarius: 'System-aware, independent, and responsive to future patterns; it teaches originality in contact with people.',
  Pisces: 'Porous, imaginative, and guided by subtle emotional signals; it teaches compassion with discernment.',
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
  Fire:
    'Fire describes how desire becomes action: instinct, vitality, courage, initiation, and creative force. When it is strong, the chart needs movement and honest risk; when it is weak, action may need more deliberate practice.',
  Earth:
    'Earth describes how insight becomes real: embodiment, stability, craft, resources, and practical follow-through. When it is strong, the chart needs tangible progress; when it is weak, grounding may need to be built on purpose.',
  Air:
    'Air describes how life becomes understandable: thought, language, social patterning, curiosity, and perspective. When it is strong, the chart needs conversation and pattern recognition; when it is weak, naming the pattern may take extra care.',
  Water:
    'Water describes how experience becomes emotionally meaningful: feeling, memory, intuition, bonding, and inner life. When it is strong, the chart needs emotional truth; when it is weak, feeling may need more time and protection.',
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
  Cardinal:
    'Cardinal signs start cycles. They show where the chart wants to initiate, steer, decide, and move life out of stuckness.',
  Fixed:
    'Fixed signs stabilize cycles. They show where the chart wants commitment, endurance, loyalty, and enough repetition to build mastery.',
  Mutable:
    'Mutable signs adapt cycles. They show where the chart learns through translation, change, revision, and movement between perspectives.',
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
  'Yang / expressive':
    'Yang / expressive signs move outward first. They process life through contact, expression, action, assertion, and visible exchange.',
  'Yin / receptive':
    'Yin / receptive signs move inward first. They process life through sensing, receiving, stabilizing, remembering, and letting the body register what is true.',
} as const

const aspectNotes = {
  Conjunction:
    'Conjunctions merge drives. They show where two parts of the chart amplify each other and need to be named separately before they can cooperate consciously.',
  Opposition:
    'Oppositions create a mirror. They show where two valid needs may appear split between self and other until both sides are held with more honesty.',
  Square:
    'Squares create pressure. They show where friction can become skill when the chart stops treating tension as failure.',
  Trine:
    'Trines show natural ease. They point to gifts that may feel obvious or effortless, but still need use and practice to become mature.',
  Sextile:
    'Sextiles show available support. They point to bridges between drives that become useful when you participate instead of waiting.',
} as const

const houseThemes = [
  {
    theme: 'Self And Signal',
    note: 'How the profile enters the room, starts a cycle, and instinctively meets life.',
    meaning:
      'This is the arena of identity, first impressions, body language, and the way life meets you before you explain yourself.',
    whyItMatters:
      'It matters because the first house shows the doorway into the chart: how the rest of the pattern becomes visible in real time.',
    practice:
      'Notice your first move in a new situation. Is it chosen, or is it an old protective reflex?',
  },
  {
    theme: 'Value And Body',
    note: 'Money, energy, possessions, self-worth, and the practical rhythm of enough.',
    meaning:
      'This is the arena of money, food, possessions, energy, self-worth, and what helps the body feel resourced.',
    whyItMatters:
      'It matters because values need a material life. This house shows where worth becomes rhythm, budget, nourishment, and enoughness.',
    practice:
      'Name one resource that supports your stability, then protect it with a concrete habit.',
  },
  {
    theme: 'Language And Learning',
    note: 'Communication style, local environment, siblings, study, and mental patterning.',
    meaning:
      'This is the arena of speech, learning, siblings, neighbors, local movement, and the everyday mind.',
    whyItMatters:
      'It matters because meaning is shaped by the words and loops you repeat. This house shows how the chart learns close to home.',
    practice:
      'Watch the sentence you repeat most often this week. Does it clarify reality or keep it small?',
  },
  {
    theme: 'Roots And Shelter',
    note: 'Home, family imprint, private belonging, and the base of emotional safety.',
    meaning:
      'This is the arena of home, family imprint, ancestry, privacy, shelter, and the base of emotional safety.',
    whyItMatters:
      'It matters because public growth needs a private root. This house shows what must feel safe enough to support the rest of life.',
    practice:
      'Ask what kind of home your nervous system actually needs, not just what looks stable from outside.',
  },
  {
    theme: 'Creation And Pleasure',
    note: 'Play, romance, art, visibility, and the courage to make life feel alive.',
    meaning:
      'This is the arena of play, romance, art, children, delight, performance, and creative risk.',
    whyItMatters:
      'It matters because vitality needs expression. This house shows where the chart practices being alive without apologizing for it.',
    practice:
      'Do one thing for aliveness rather than productivity, then notice what it teaches about desire.',
  },
  {
    theme: 'Ritual And Repair',
    note: 'Daily work, health, service, craft, and the systems that keep life coherent.',
    meaning:
      'This is the arena of daily work, health, service, craft, repair, and the small systems that keep life coherent.',
    whyItMatters:
      'It matters because insight becomes character through repetition. This house shows where ordinary habits shape the whole chart.',
    practice:
      'Choose one small repair: a routine, boundary, cleanup, or health habit that would make tomorrow easier.',
  },
  {
    theme: 'Mirror And Bond',
    note: 'Partnerships, agreements, projection, and the art of meeting an equal other.',
    meaning:
      'This is the arena of partnership, contracts, open conflict, projection, and the art of meeting an equal other.',
    whyItMatters:
      'It matters because relationship reveals what private reflection can miss. This house shows how the chart learns through honest contact.',
    practice:
      'Ask what you keep expecting another person to carry that may also belong to you.',
  },
  {
    theme: 'Depth And Exchange',
    note: 'Shared resources, intimacy, grief, trust, and psychological transformation.',
    meaning:
      'This is the arena of intimacy, shared resources, grief, debt, trust, inheritance, and psychological transformation.',
    whyItMatters:
      'It matters because some growth requires surrender, not control. This house shows where the chart meets what cannot be managed alone.',
    practice:
      'Name one place where honesty would create more trust than control does.',
  },
  {
    theme: 'Meaning And Range',
    note: 'Travel, belief, teaching, publishing, and the search for a larger frame.',
    meaning:
      'This is the arena of belief, travel, teaching, publishing, study, and the search for a larger frame.',
    whyItMatters:
      'It matters because experience needs meaning. This house shows how the chart widens beyond inherited assumptions.',
    practice:
      'Test one belief through lived practice instead of only defending it as an idea.',
  },
  {
    theme: 'Calling And Structure',
    note: 'Public role, career, responsibility, authority, and durable achievement.',
    meaning:
      'This is the arena of calling, public role, career, responsibility, authority, reputation, and durable achievement.',
    whyItMatters:
      'It matters because gifts need a structure that can be seen and trusted. This house shows where private capacity becomes public responsibility.',
    practice:
      'Ask what kind of responsibility would make you more honest rather than merely more impressive.',
  },
  {
    theme: 'Community And Future',
    note: 'Friendship, networks, collective intelligence, hopes, and long-range vision.',
    meaning:
      'This is the arena of friendship, networks, community, future vision, group belonging, and collective intelligence.',
    whyItMatters:
      'It matters because the chart does not mature in isolation. This house shows where personal gifts meet a wider field.',
    practice:
      'Notice which communities make your future larger and which ones make your selfhood smaller.',
  },
  {
    theme: 'Mystery And Release',
    note: 'Dreams, solitude, hidden patterns, spiritual digestion, and endings.',
    meaning:
      'This is the arena of solitude, dreams, hidden patterns, endings, retreat, and what the psyche digests below the surface.',
    whyItMatters:
      'It matters because not all growth is visible. This house shows where the chart releases old material and listens beneath noise.',
    practice:
      'Give one hidden pattern quiet attention without rushing to explain it, fix it, or perform it.',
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

function getGeocentricLongitude(body: Body, date: Date) {
  if (body === Body.Moon) return EclipticGeoMoon(date).lon

  const vector = GeoVector(body, date, true)
  const ecliptic = Ecliptic(vector)

  return ecliptic.elon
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
    meaning: house.meaning,
    whyItMatters: house.whyItMatters,
    practice: house.practice,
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
        firstBody: firstPlacement.body,
        secondBody: secondPlacement.body,
        firstDrive: getBodyDriveSummary(firstPlacement.body),
        secondDrive: getBodyDriveSummary(secondPlacement.body),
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
    'Element Pattern',
    'Element pattern shows the basic kind of intelligence the chart repeats most: action, embodiment, thought, or feeling.',
    ['Fire', 'Earth', 'Air', 'Water'],
    elementCounts,
    elementNotes,
  )
  const modalities = createMetricGroup(
    'How Your Energy Moves',
    'Movement pattern shows whether the chart tends to begin, hold steady, or adapt when life asks for change.',
    ['Cardinal', 'Fixed', 'Mutable'],
    modalityCounts,
    modalityNotes,
  )
  const polarities = createMetricGroup(
    'Outward and Inward Flow',
    'Flow pattern shows whether the chart usually reaches outward first or processes inward before acting.',
    ['Yang / expressive', 'Yin / receptive'],
    polarityCounts,
    polarityNotes,
  )
  const aspectMetrics = createMetricGroup(
    'Relationship Patterns',
    'Relationship pattern shows how different inner drives cooperate, challenge, mirror, or support each other.',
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
        note:
          elements.dominant?.label === 'Air'
            ? 'Air dominance means the chart organizes life through thought, language, perspective, and pattern recognition. It matters because insight can come quickly, but embodiment must be chosen.'
            : elements.dominant?.label === 'Fire'
              ? 'Fire dominance means the chart organizes life through action, courage, instinct, and creative force. It matters because movement restores vitality, but urgency needs discernment.'
              : elements.dominant?.label === 'Earth'
                ? 'Earth dominance means the chart organizes life through the body, resources, craft, and practical reality. It matters because the pattern needs tangible proof, rhythm, and follow-through.'
                : elements.dominant?.label === 'Water'
                  ? 'Water dominance means the chart organizes life through feeling, memory, intuition, and bonding. It matters because emotional truth is central, but boundaries keep it usable.'
                  : 'No single element dominates, so the chart needs range: action, grounding, perspective, and emotional truth all matter.',
      },
      {
        label: 'Dominant Modality',
        value: getDominantLabel(modalities.buckets),
        note:
          modalities.dominant?.label === 'Cardinal'
            ? 'Cardinal dominance means energy clarifies by starting. The growth work is choosing which beginnings deserve follow-through.'
            : modalities.dominant?.label === 'Fixed'
              ? 'Fixed dominance means energy clarifies by staying. The growth work is knowing when loyalty has become resistance.'
              : modalities.dominant?.label === 'Mutable'
                ? 'Mutable dominance means energy clarifies by adapting. The growth work is letting flexibility become direction, not endless revision.'
                : 'No single movement style dominates, so the chart may need to choose between starting, sustaining, and adapting by context.',
      },
      {
        label: 'Dominant Polarity',
        value: getDominantLabel(polarities.buckets),
        note:
          polarities.dominant?.label === 'Yang / expressive'
            ? 'Expressive dominance means the chart often processes through contact, speech, movement, and visible exchange. The growth work is pausing long enough to know what the action serves.'
            : polarities.dominant?.label === 'Yin / receptive'
              ? 'Receptive dominance means the chart often processes through sensing, receiving, remembering, and stabilizing. The growth work is letting the inner signal become clear enough to act.'
              : 'The chart asks for balance between outward expression and inward processing rather than favoring one flow.',
      },
      {
        label: 'Strongest Relationship Pattern',
        value: dominantAspectLabel,
        note:
          dominantAspectLabel === 'Conjunction'
            ? 'Conjunction dominance means inner drives fuse and amplify. The growth work is naming each drive so power becomes choice.'
            : dominantAspectLabel === 'Opposition'
              ? 'Opposition dominance means inner drives mirror each other through polarity. The growth work is holding both sides without projection.'
              : dominantAspectLabel === 'Square'
                ? 'Square dominance means pressure is a teacher. The growth work is turning friction into skill instead of self-judgment.'
                : dominantAspectLabel === 'Trine'
                  ? 'Trine dominance means ease is a real resource. The growth work is practicing the gift so it does not stay passive.'
                  : dominantAspectLabel === 'Sextile'
                    ? 'Sextile dominance means support is available through participation. The growth work is acting on the bridge.'
                    : 'Major aspects will appear when the calculated placements form close patterns.',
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
  const moonLongitude = getGeocentricLongitude(Body.Moon, date)
  const placements: CalculatedPlacement[] = [
    createPlacement('Sun', sunLongitude, 'Core identity expresses as:', placementAccuracy),
    createPlacement('Moon', moonLongitude, 'Emotional patterning expresses as:', placementAccuracy),
  ]
  let houses: ChartHouse[] = []
  const innerPlanets = innerPlanetBodies.map((planet) =>
    createPlacement(
        planet.body,
        getGeocentricLongitude(planet.astronomyBody, date),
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
