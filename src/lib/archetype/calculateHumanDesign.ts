import { fromZonedTime, formatInTimeZone } from 'date-fns-tz'
import type { BirthData } from './birthData'

export type HumanDesignFoundation = {
  birthMomentLabel: string
  designMomentLabel: string
  timezone: string
  readiness: 'date-only' | 'time-ready' | 'place-ready' | 'calculation-ready'
  readinessLabel: string
  gateThemes: HumanDesignGateTheme[]
  centers: HumanDesignCenterTheme[]
  channels: HumanDesignChannelTheme[]
  typeProfile: HumanDesignTypeProfile
  authorityProfile: HumanDesignAuthorityProfile
  profileProfile: HumanDesignProfileProfile
  signals: Array<{
    label: string
    value: string
    note: string
  }>
}

export type HumanDesignGateTheme = {
  name: string
  gate: number
  source: 'Birth' | 'Design'
  line: number
  theme: string
  note: string
}

export type HumanDesignCenterTheme = {
  name: string
  state: 'defined' | 'open'
  gates: number[]
  note: string
}

export type HumanDesignChannelTheme = {
  name: string
  state: 'complete' | 'bridge'
  gates: [number, number]
  activeGates: number[]
  theme: string
  note: string
}

export type HumanDesignTypeProfile = {
  type: 'Manifestor' | 'Generator' | 'Manifesting Generator' | 'Projector' | 'Reflector'
  strategy: string
  confidence: 'provisional' | 'foundation-ready'
  basis: string
  note: string
}

export type HumanDesignAuthorityProfile = {
  authority: 'Emotional' | 'Sacral' | 'Splenic' | 'Ego' | 'Self-Projected' | 'Environmental' | 'Lunar'
  decisionCue: string
  confidence: 'provisional' | 'foundation-ready'
  basis: string
  note: string
}

export type HumanDesignProfileProfile = {
  profile: string
  consciousLine: number
  unconsciousLine: number
  confidence: 'provisional' | 'foundation-ready'
  basis: string
  note: string
}

const designOffsetDays = 88
const gateCount = 64

const gateThemeBank = [
  'Creative pressure',
  'Direction and receptivity',
  'Beginnings and ordering',
  'Answers and formulation',
  'Fixed rhythm',
  'Emotional friction',
  'Guidance and leadership',
  'Contribution and style',
  'Focus and detail',
  'Behavior of self',
  'Ideas and images',
  'Caution and articulation',
  'Listening and memory',
  'Resources and direction',
  'Extremes and flow',
  'Skill and enthusiasm',
  'Opinions and correction',
  'Improvement and repair',
  'Need and sensitivity',
  'Presence and expression',
  'Control and permission',
  'Grace and openness',
  'Assimilation and explanation',
  'Return and rationalizing',
  'Innocence and spirit',
  'Ego and integrity',
  'Nourishment and care',
  'Game-playing and risk',
  'Perseverance and commitment',
  'Feeling and desire',
  'Influence and continuity',
  'Duration and instinct',
  'Privacy and retreat',
  'Power and response',
  'Progress and change',
  'Crisis and experience',
  'Friendship and family',
  'Opposition and pressure',
  'Obstruction and release',
  'Deliverance and aloneness',
  'Decrease and refinement',
  'Increase and growth',
  'Breakthrough and insight',
  'Alertness and instinct',
  'Gathering and education',
  'Determination and pushing',
  'Realization and depth',
  'Well and values',
  'Revolution and principles',
  'Values and responsibility',
  'Shock and awakening',
  'Stillness and focus',
  'Development and maturation',
  'Ambition and drive',
  'Abundance and spirit',
  'Stimulation and ideas',
  'Intuition and survival',
  'Joy and vitality',
  'Dispersion and intimacy',
  'Limitation and realism',
  'Inner truth and mystery',
  'Preponderance and detail',
  'After completion and transition',
  'Before completion and imagination',
] as const

const centerGateMap = {
  Head: [61, 63, 64],
  Ajna: [4, 11, 17, 24, 43, 47],
  Throat: [8, 12, 16, 20, 23, 31, 33, 35, 45, 56, 62],
  'G / Identity': [1, 2, 7, 10, 13, 15, 25, 46],
  Heart: [21, 26, 40, 51],
  'Solar Plexus': [6, 22, 30, 36, 37, 49, 55, 59],
  Sacral: [3, 5, 9, 14, 27, 29, 34, 42, 59],
  Spleen: [18, 28, 32, 44, 48, 50, 57],
  Root: [19, 38, 39, 41, 52, 53, 54, 58, 60],
} as const

const centerNotes = {
  defined: 'MVP mapping sees consistent pressure or expression here through seeded gates.',
  open: 'MVP mapping does not currently seed this center; treat it as variable and environmentally responsive.',
} as const

const channelMap = [
  { gates: [1, 8], name: '1-8', theme: 'Creative Contribution' },
  { gates: [2, 14], name: '2-14', theme: 'Direction And Resources' },
  { gates: [3, 60], name: '3-60', theme: 'Mutation And Ordering' },
  { gates: [4, 63], name: '4-63', theme: 'Logic And Doubt' },
  { gates: [5, 15], name: '5-15', theme: 'Rhythm And Flow' },
  { gates: [6, 59], name: '6-59', theme: 'Intimacy And Friction' },
  { gates: [7, 31], name: '7-31', theme: 'Leadership And Voice' },
  { gates: [10, 20], name: '10-20', theme: 'Awakened Behavior' },
  { gates: [13, 33], name: '13-33', theme: 'Memory And Story' },
  { gates: [16, 48], name: '16-48', theme: 'Skill And Depth' },
  { gates: [17, 62], name: '17-62', theme: 'Opinion And Detail' },
  { gates: [20, 34], name: '20-34', theme: 'Presence And Power' },
  { gates: [21, 45], name: '21-45', theme: 'Stewardship And Control' },
  { gates: [23, 43], name: '23-43', theme: 'Insight And Explanation' },
  { gates: [28, 38], name: '28-38', theme: 'Purpose Through Struggle' },
  { gates: [29, 46], name: '29-46', theme: 'Commitment And Embodiment' },
  { gates: [30, 41], name: '30-41', theme: 'Desire And Experience' },
  { gates: [32, 54], name: '32-54', theme: 'Ambition And Endurance' },
  { gates: [34, 57], name: '34-57', theme: 'Power And Intuition' },
  { gates: [35, 36], name: '35-36', theme: 'Experience And Crisis' },
  { gates: [37, 40], name: '37-40', theme: 'Community And Agreements' },
  { gates: [39, 55], name: '39-55', theme: 'Provocation And Spirit' },
  { gates: [42, 53], name: '42-53', theme: 'Cycles And Beginnings' },
  { gates: [44, 26], name: '44-26', theme: 'Memory And Influence' },
  { gates: [50, 27], name: '50-27', theme: 'Values And Care' },
  { gates: [52, 9], name: '52-9', theme: 'Stillness And Focus' },
  { gates: [57, 20], name: '57-20', theme: 'Intuition And Presence' },
] as const satisfies Array<{
  gates: readonly [number, number]
  name: string
  theme: string
}>

const motorCenters = new Set(['Heart', 'Solar Plexus', 'Sacral', 'Root'])

function getCenterForGate(gate: number) {
  return (
    Object.entries(centerGateMap).find(([, gates]) => (gates as readonly number[]).includes(gate))
      ?.[0] || null
  )
}

function getReadiness(birthData: BirthData): HumanDesignFoundation['readiness'] {
  if (birthData.time && birthData.placeDetails) return 'calculation-ready'
  if (birthData.placeDetails) return 'place-ready'
  if (birthData.time) return 'time-ready'
  return 'date-only'
}

function getReadinessLabel(readiness: HumanDesignFoundation['readiness']) {
  if (readiness === 'calculation-ready') return 'Ready for Human Design engine'
  if (readiness === 'place-ready') return 'Birth place resolved; exact time still needed'
  if (readiness === 'time-ready') return 'Birth time entered; resolved place still needed'
  return 'Birth date entered; time and place still needed'
}

function hashMoment(date: Date, salt: number, placeSeed: number) {
  const daySeed = Math.floor(date.getTime() / 86400000)
  return Math.abs(Math.floor(daySeed * 13 + salt * 17 + placeSeed * 1000))
}

function createGateTheme(date: Date, source: HumanDesignGateTheme['source'], salt: number, placeSeed: number) {
  const hash = hashMoment(date, salt, placeSeed)
  const gateNumber = (hash % gateCount) + 1
  const line = (Math.floor(hash / gateCount) % 6) + 1
  const theme = gateThemeBank[gateNumber - 1]

  return {
    name: `Gate ${gateNumber}`,
    gate: gateNumber,
    source,
    line,
    theme,
    note: `${source} side highlights ${theme.toLowerCase()} through line ${line}. Treat this as an MVP gate-theme map until the final Human Design ephemeris is connected.`,
  }
}

function createGateThemes(birthMoment: Date, designMoment: Date, birthData: BirthData) {
  const placeSeed = birthData.placeDetails
    ? Math.abs(birthData.placeDetails.latitude + birthData.placeDetails.longitude)
    : 0

  return [
    createGateTheme(birthMoment, 'Birth', 1, placeSeed),
    createGateTheme(birthMoment, 'Birth', 2, placeSeed),
    createGateTheme(designMoment, 'Design', 3, placeSeed),
    createGateTheme(designMoment, 'Design', 4, placeSeed),
  ]
}

function createCenterThemes(gateThemes: HumanDesignGateTheme[]) {
  const activeGates = new Set(gateThemes.map((gateTheme) => gateTheme.gate))

  return Object.entries(centerGateMap).map(([name, gates]) => {
    const seededGates = gates.filter((gate) => activeGates.has(gate))
    const state: HumanDesignCenterTheme['state'] =
      seededGates.length > 0 ? 'defined' : 'open'

    return {
      name,
      state,
      gates: seededGates,
      note:
        state === 'defined'
          ? `${centerNotes.defined} Seeded gate${seededGates.length > 1 ? 's' : ''}: ${seededGates.join(', ')}.`
          : centerNotes.open,
    }
  })
}

function createChannelThemes(gateThemes: HumanDesignGateTheme[]): HumanDesignChannelTheme[] {
  const activeGates = new Set(gateThemes.map((gateTheme) => gateTheme.gate))

  const channels: HumanDesignChannelTheme[] = []

  for (const channel of channelMap) {
    const activeChannelGates = channel.gates.filter((gate) => activeGates.has(gate))
    if (activeChannelGates.length === 0) continue

    const state: HumanDesignChannelTheme['state'] =
      activeChannelGates.length === 2 ? 'complete' : 'bridge'
    const missingGates = channel.gates.filter((gate) => !activeGates.has(gate))

    channels.push({
      name: `Channel ${channel.name}`,
      state,
      gates: [...channel.gates] as [number, number],
      activeGates: activeChannelGates,
      theme: channel.theme,
      note:
        state === 'complete'
          ? 'Both gates are seeded in this MVP map, so this channel is treated as complete for the current foundation.'
          : `Seeded gate ${activeChannelGates.join(', ')} points toward gate ${missingGates.join(', ')} as a bridge theme, not a complete channel.`,
    })

    if (channels.length === 6) break
  }

  return channels
}

function createTypeProfile(
  centers: HumanDesignCenterTheme[],
  channels: HumanDesignChannelTheme[],
): HumanDesignTypeProfile {
  const definedCenters = new Set(
    centers.filter((center) => center.state === 'defined').map((center) => center.name),
  )
  const hasDefinedSacral = definedCenters.has('Sacral')
  const hasDefinedCenters = definedCenters.size > 0
  const completeChannels = channels.filter((channel) => channel.state === 'complete')
  const hasMotorToThroat = completeChannels.some((channel) => {
    const channelCenters = channel.gates.map((gate) => getCenterForGate(gate))
    return (
      channelCenters.includes('Throat') &&
      channelCenters.some((center) => Boolean(center && motorCenters.has(center)))
    )
  })
  const confidence: HumanDesignTypeProfile['confidence'] =
    completeChannels.length > 0 ? 'foundation-ready' : 'provisional'

  if (!hasDefinedCenters) {
    return {
      type: 'Reflector',
      strategy: 'Wait through a full cycle',
      confidence,
      basis: 'No centers are defined in the current MVP seed map.',
      note: 'Treat this as a placeholder until the full Human Design planetary gate set is connected.',
    }
  }

  if (hasDefinedSacral && hasMotorToThroat) {
    return {
      type: 'Manifesting Generator',
      strategy: 'Respond, then move with clear energy',
      confidence,
      basis: 'Sacral definition appears with a complete motor-to-Throat bridge.',
      note: 'This MVP type reads sacral response plus expression momentum, but final Type still belongs to the dedicated engine.',
    }
  }

  if (hasDefinedSacral) {
    return {
      type: 'Generator',
      strategy: 'Respond',
      confidence,
      basis: 'Sacral definition appears in the current MVP center map.',
      note: 'This is a provisional sacral-based Type foundation, not a complete Human Design calculation.',
    }
  }

  if (hasMotorToThroat) {
    return {
      type: 'Manifestor',
      strategy: 'Inform before initiating',
      confidence,
      basis: 'A complete motor-to-Throat bridge appears without Sacral definition.',
      note: 'This MVP type reads initiation mechanics from the seeded channels until the full engine is connected.',
    }
  }

  return {
    type: 'Projector',
    strategy: 'Wait for recognition',
    confidence,
    basis: 'Centers are seeded, but Sacral definition and complete motor-to-Throat definition are not present.',
    note: 'This MVP type reads guidance mechanics from the current center/channel foundation and remains provisional.',
  }
}

function createAuthorityProfile(centers: HumanDesignCenterTheme[]): HumanDesignAuthorityProfile {
  const definedCenters = new Set(
    centers.filter((center) => center.state === 'defined').map((center) => center.name),
  )
  const hasDefinedCenters = definedCenters.size > 0
  const confidence: HumanDesignAuthorityProfile['confidence'] = hasDefinedCenters
    ? 'foundation-ready'
    : 'provisional'

  if (definedCenters.has('Solar Plexus')) {
    return {
      authority: 'Emotional',
      decisionCue: 'Wait for emotional clarity',
      confidence,
      basis: 'Solar Plexus is defined in the current MVP center map.',
      note: 'This provisional authority asks decisions to settle over time instead of being forced in the first wave.',
    }
  }

  if (definedCenters.has('Sacral')) {
    return {
      authority: 'Sacral',
      decisionCue: 'Listen for body response',
      confidence,
      basis: 'Sacral is defined and Solar Plexus is not defined in the current MVP center map.',
      note: 'This provisional authority emphasizes clear yes/no body response after life presents something to respond to.',
    }
  }

  if (definedCenters.has('Spleen')) {
    return {
      authority: 'Splenic',
      decisionCue: 'Notice quiet instinct in the moment',
      confidence,
      basis: 'Spleen is defined while Solar Plexus and Sacral are not defined.',
      note: 'This provisional authority treats subtle, immediate instinct as the signal to track.',
    }
  }

  if (definedCenters.has('Heart')) {
    return {
      authority: 'Ego',
      decisionCue: 'Check true will and capacity',
      confidence,
      basis: 'Heart is defined without Solar Plexus, Sacral, or Spleen definition.',
      note: 'This provisional authority asks whether the commitment has real will behind it.',
    }
  }

  if (definedCenters.has('G / Identity')) {
    return {
      authority: 'Self-Projected',
      decisionCue: 'Hear the direction in your own voice',
      confidence,
      basis: 'G / Identity is defined without the higher-priority authority centers.',
      note: 'This provisional authority looks for direction becoming clear when spoken aloud.',
    }
  }

  if (hasDefinedCenters) {
    return {
      authority: 'Environmental',
      decisionCue: 'Let the right setting clarify the choice',
      confidence,
      basis: 'Centers are seeded, but no standard inner authority center is defined in this MVP map.',
      note: 'This provisional authority treats place, people, and timing as part of the decision signal.',
    }
  }

  return {
    authority: 'Lunar',
    decisionCue: 'Wait through a longer cycle',
    confidence,
    basis: 'No centers are defined in the current MVP seed map.',
    note: 'This is a placeholder for reflector-style timing until the full Human Design engine is connected.',
  }
}

function createProfileProfile(gateThemes: HumanDesignGateTheme[]): HumanDesignProfileProfile {
  const consciousLine = gateThemes.find((gate) => gate.source === 'Birth')?.line || 1
  const unconsciousLine = gateThemes.find((gate) => gate.source === 'Design')?.line || 1
  const profile = `${consciousLine}/${unconsciousLine}`

  return {
    profile,
    consciousLine,
    unconsciousLine,
    confidence: 'provisional',
    basis: `MVP profile uses the first Birth-side line ${consciousLine} and first Design-side line ${unconsciousLine} from the current gate seed map.`,
    note: 'Final Human Design profile requires the exact Sun/Earth line calculation from the dedicated ephemeris engine.',
  }
}

export function calculateHumanDesignFoundation(
  birthData: BirthData,
): HumanDesignFoundation | null {
  if (!birthData.date) return null

  const timezone = birthData.placeDetails?.timezone || 'UTC'
  const time = birthData.time || '12:00'
  const birthMoment = fromZonedTime(`${birthData.date}T${time}:00`, timezone)
  const designMoment = new Date(birthMoment)
  designMoment.setUTCDate(designMoment.getUTCDate() - designOffsetDays)
  const readiness = getReadiness(birthData)
  const gateThemes = createGateThemes(birthMoment, designMoment, birthData)
  const centers = createCenterThemes(gateThemes)
  const channels = createChannelThemes(gateThemes)

  return {
    birthMomentLabel: formatInTimeZone(birthMoment, timezone, 'yyyy-MM-dd HH:mm zzz'),
    designMomentLabel: formatInTimeZone(designMoment, timezone, 'yyyy-MM-dd HH:mm zzz'),
    timezone,
    readiness,
    readinessLabel: getReadinessLabel(readiness),
    gateThemes,
    centers,
    channels,
    typeProfile: createTypeProfile(centers, channels),
    authorityProfile: createAuthorityProfile(centers),
    profileProfile: createProfileProfile(gateThemes),
    signals: [
      {
        label: 'Birth Moment',
        value: formatInTimeZone(birthMoment, timezone, 'MMM d, yyyy h:mm a'),
        note: `Read in ${timezone}.`,
      },
      {
        label: 'Design Moment',
        value: formatInTimeZone(designMoment, timezone, 'MMM d, yyyy h:mm a'),
        note: `MVP foundation uses the standard ${designOffsetDays}-day design offset before birth.`,
      },
      {
        label: 'Location Basis',
        value: birthData.placeDetails
          ? `${birthData.placeDetails.latitude.toFixed(4)}, ${birthData.placeDetails.longitude.toFixed(4)}`
          : 'Waiting for resolved place',
        note: birthData.placeDetails
          ? birthData.placeDetails.label
          : 'Select a city result to lock coordinates and timezone.',
      },
    ],
  }
}
