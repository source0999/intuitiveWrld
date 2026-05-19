export type PlacementInterpretation = {
  title: string
  core: string
  gift: string
  shadow: string
  growthCue: string
}

export type AspectInterpretation = {
  title: string
  core: string
  gift: string
  shadow: string
  integrationCue: string
}

export type HouseInterpretation = {
  lifeDomain: string
  core: string
  growthQuestion: string
  practice: string
}

export type SynthesisMetricBucket = {
  label: string
  count: number
  percent: number
  note: string
}

export type SynthesisMetricGroup = {
  buckets: SynthesisMetricBucket[]
}

export type SynthesisMetrics = {
  elements: SynthesisMetricGroup
  modalities: SynthesisMetricGroup
  polarities: SynthesisMetricGroup
  aspects: SynthesisMetricGroup
}

export type ChartSynthesis = {
  headline: string
  chartThesis: string
  overview: string
  dominantPattern: string
  howYouProcessLife: string
  strongestGifts: string
  overusePattern: string
  relationshipMirror: string
  callingSignal: string
  emotionalRegulationCue: string
  growthEdge: string
  integrationPath: string
  integrationPractice: string
  reflectionPrompts: string[]
}

type SynthesisAspectInput = {
  bodies: string
  aspect: string
  orb: number
}

const bodyFunctions = {
  Sun: 'conscious identity, vitality, and life-force direction',
  Moon: 'emotional needs, memory, instinct, and inner safety',
  Ascendant: 'life interface, first move, presence, and entry style',
  Mercury: 'mind, language, learning, decision style, and perception',
  Venus: 'affection, beauty, bonding, values, and receptivity',
  Mars: 'drive, pursuit, boundaries, anger, and action style',
  Jupiter: 'growth, faith, expansion, wisdom, and opportunity pattern',
  Saturn: 'structure, maturity, fear, responsibility, and long-term integrity',
} as const

const aspectTypeInterpretations = {
  Conjunction: {
    title: 'Fused Energy',
    core: 'These drives tend to amplify each other and may feel like one combined instinct.',
    gift: 'Concentration, immediacy, and a strong internal signal when the energy is conscious.',
    shadow: 'Over-identifying with the pattern or struggling to separate one need from another.',
    integrationCue: 'Name both drives before acting so the stronger one does not speak for the whole system.',
  },
  Opposition: {
    title: 'Polarity Mirror',
    core: 'These drives can pull awareness between two poles, often becoming clearer through relationship or contrast.',
    gift: 'Perspective, balance, and the ability to hold complexity without collapsing either side.',
    shadow: 'Projection, over-correction, or treating one pole as the problem and the other as the solution.',
    integrationCue: 'Ask what each side is protecting, then choose a response that gives both a seat at the table.',
  },
  Square: {
    title: 'Creative Friction',
    core: 'These drives create pressure that asks for practice, honesty, and skill-building.',
    gift: 'Motivation, resilience, and the capacity to turn tension into embodied competence.',
    shadow: 'Reacting from pressure, forcing resolution, or interpreting friction as personal failure.',
    integrationCue: 'Slow the reaction, identify the exact tension, and take one action that builds capacity.',
  },
  Trine: {
    title: 'Natural Flow',
    core: 'These drives tend to cooperate easily and may feel available without much effort.',
    gift: 'Ease, grace, and a natural talent that can support the rest of the chart.',
    shadow: 'Complacency, underuse, or assuming the gift will develop without participation.',
    integrationCue: 'Use the ease deliberately so it becomes a practiced strength rather than background comfort.',
  },
  Sextile: {
    title: 'Available Bridge',
    core: 'These drives can support each other when the connection is consciously used.',
    gift: 'Opportunity, cooperation, and a practical bridge between different parts of the self.',
    shadow: 'Waiting for potential to activate itself or overlooking a quiet source of support.',
    integrationCue: 'Take one small action that lets the two drives collaborate in real life.',
  },
} as const

const signInterpretations = {
  Aries: {
    core: 'direct movement, courage, immediacy, and the willingness to begin before the whole path is visible',
    gift: 'clean instinct, brave initiation, and the ability to bring dormant energy back to life',
    shadow: 'reactivity, impatience, or confusing urgency with truth',
    growthCue: 'pause long enough to choose the action, then let the action be honest and clean',
  },
  Taurus: {
    core: 'embodiment, steadiness, loyalty, and the slow building of durable value',
    gift: 'grounded presence, patience, and the ability to make inner values tangible',
    shadow: 'stagnation, over-attachment, or staying comfortable after life has asked for movement',
    growthCue: 'let the body register what is true, then take one practical step that honors it',
  },
  Gemini: {
    core: 'curiosity, language, pattern recognition, and movement between perspectives',
    gift: 'mental agility, flexible communication, and the ability to name connections quickly',
    shadow: 'scattering attention, over-processing, or staying in possibility to avoid embodiment',
    growthCue: 'choose one insight and make it real before chasing the next signal',
  },
  Cancer: {
    core: 'emotional memory, protection, belonging, and instinctive care',
    gift: 'deep sensitivity, relational attunement, and the ability to create safety',
    shadow: 'defensiveness, mood-led withdrawal, or carrying old needs into present choices',
    growthCue: 'name the need underneath the feeling before deciding how to protect it',
  },
  Leo: {
    core: 'creative life-force, visibility, play, and heartfelt self-expression',
    gift: 'warmth, courage, generosity, and the ability to animate a room through presence',
    shadow: 'performing for approval, pride, or withholding expression when it cannot be perfect',
    growthCue: 'practice being seen for what is sincere rather than what is impressive',
  },
  Virgo: {
    core: 'discernment, craft, refinement, service, and attention to what can be improved',
    gift: 'precision, usefulness, humility, and the ability to turn chaos into a workable system',
    shadow: 'self-criticism, over-correction, or treating imperfection as proof of failure',
    growthCue: 'improve one small thing without making your worth depend on the result',
  },
  Libra: {
    core: 'relationship, beauty, reciprocity, proportion, and the intelligence of balance',
    gift: 'social grace, aesthetic sensitivity, and the ability to understand multiple sides',
    shadow: 'people-pleasing, indecision, or losing the self while trying to preserve harmony',
    growthCue: 'include your own desire as one of the realities being balanced',
  },
  Scorpio: {
    core: 'depth, privacy, truth beneath appearances, intensity, and transformation',
    gift: 'emotional courage, penetrating insight, and the capacity to metabolize what others avoid',
    shadow: 'control, suspicion, or mistaking guardedness for power',
    growthCue: 'let honesty become intimacy rather than only protection',
  },
  Sagittarius: {
    core: 'meaning, range, exploration, teaching, and the search for a wider horizon',
    gift: 'faith, perspective, humor, and the ability to connect experience to purpose',
    shadow: 'restlessness, over-certainty, or skipping over detail in the name of freedom',
    growthCue: 'test the belief through lived practice, not only enthusiasm',
  },
  Capricorn: {
    core: 'structure, responsibility, patience, mastery, and long-range integrity',
    gift: 'discipline, resilience, and the ability to build something that can hold weight',
    shadow: 'rigidity, over-control, or confusing achievement with emotional safety',
    growthCue: 'build the structure around a real value, not around fear of falling behind',
  },
  Aquarius: {
    core: 'systems, independence, future patterning, friendship, and collective intelligence',
    gift: 'original thought, principled distance, and the ability to see beyond inherited norms',
    shadow: 'detachment, contrarian armor, or living in theory instead of contact',
    growthCue: 'bring the insight back into relationship where it can become useful',
  },
  Pisces: {
    core: 'imagination, empathy, porousness, dreams, and subtle emotional perception',
    gift: 'compassion, intuition, symbolic intelligence, and the ability to soften hard edges',
    shadow: 'avoidance, confusion, or absorbing what belongs to someone else',
    growthCue: 'give the feeling a boundary so intuition can become guidance instead of overwhelm',
  },
} as const

const fallbackInterpretation: PlacementInterpretation = {
  title: 'Waiting for exact birth data',
  core: 'This layer needs exact birth time and resolved place coordinates before it can be interpreted responsibly.',
  gift: 'Leaving it open keeps the reading honest.',
  shadow: 'Guessing here would make the chart feel more complete than the data supports.',
  growthCue: 'Add exact time and place when available, then return to this part of the map.',
}

export function getPlacementInterpretation(body: string, sign: string): PlacementInterpretation {
  const bodyFunction = bodyFunctions[body as keyof typeof bodyFunctions]
  const signInterpretation = signInterpretations[sign as keyof typeof signInterpretations]

  if (!bodyFunction || !signInterpretation) return fallbackInterpretation

  return {
    title: `${body} in ${sign}`,
    core: `This placement can describe ${bodyFunction} expressing through ${signInterpretation.core}.`,
    gift: signInterpretation.gift,
    shadow: signInterpretation.shadow,
    growthCue: signInterpretation.growthCue,
  }
}

export function getBodyFunction(body: string) {
  return bodyFunctions[body as keyof typeof bodyFunctions] || body.toLowerCase()
}

export function getAspectInterpretation(aspect: string, firstBody: string, secondBody: string) {
  const aspectInterpretation =
    aspectTypeInterpretations[aspect as keyof typeof aspectTypeInterpretations]

  if (!aspectInterpretation) {
    return {
      title: 'Chart Relationship',
      core: `This pattern links ${getBodyFunction(firstBody)} with ${getBodyFunction(secondBody)}.`,
      gift: 'The relationship becomes useful when both drives are noticed clearly.',
      shadow: 'The pattern can become confusing when one drive is allowed to explain the whole story.',
      integrationCue: 'Name both parts of the pattern before deciding what it asks from you.',
    }
  }

  return {
    title: aspectInterpretation.title,
    core: `This pattern links ${getBodyFunction(firstBody)} with ${getBodyFunction(secondBody)}. ${aspectInterpretation.core}`,
    gift: aspectInterpretation.gift,
    shadow: aspectInterpretation.shadow,
    integrationCue: aspectInterpretation.integrationCue,
  }
}

function getDominantBuckets(buckets: SynthesisMetricBucket[]) {
  const highestCount = Math.max(...buckets.map((bucket) => bucket.count))

  if (highestCount === 0) return []

  return buckets.filter((bucket) => bucket.count === highestCount)
}

function getDominantLabel(buckets: SynthesisMetricBucket[]) {
  const dominantBuckets = getDominantBuckets(buckets)

  if (dominantBuckets.length === 0) return 'Waiting'
  if (dominantBuckets.length === buckets.length) return 'Mixed'

  return dominantBuckets.map((bucket) => bucket.label).join(' + ')
}

function getBucketNote(metrics: SynthesisMetrics, group: keyof SynthesisMetrics, label: string) {
  return metrics[group].buckets.find((bucket) => bucket.label === label)?.note || ''
}

function getAspectGrowthEdge(aspect: string) {
  if (aspect === 'Square') {
    return 'The growth edge is turning pressure into skill without treating friction as failure.'
  }

  if (aspect === 'Opposition') {
    return 'The growth edge is balancing both sides of a polarity instead of outsourcing one side to other people.'
  }

  if (aspect === 'Conjunction') {
    return 'The growth edge is separating fused drives clearly enough that each one can mature.'
  }

  if (aspect === 'Trine') {
    return 'The growth edge is participating in natural gifts so ease becomes mastery rather than background comfort.'
  }

  if (aspect === 'Sextile') {
    return 'The growth edge is acting on available support instead of waiting for potential to activate itself.'
  }

  return 'The growth edge is noticing the dominant pattern without letting it crowd out quieter parts of the chart.'
}

function describeElement(element: string) {
  if (element === 'Fire') {
    return 'life tends to clarify through movement, courage, creative risk, and direct contact with desire'
  }

  if (element === 'Earth') {
    return 'life tends to clarify through the body, practical evidence, repetition, craft, and tangible commitments'
  }

  if (element === 'Air') {
    return 'life tends to clarify through language, pattern recognition, perspective, and honest exchange'
  }

  if (element === 'Water') {
    return 'life tends to clarify through feeling, memory, intuition, attachment, and emotional truth'
  }

  return 'the chart is not organized around one obvious temperament, so balance and context matter more than a single dominant style'
}

function describeModality(modality: string) {
  if (modality === 'Cardinal') {
    return 'you are likely to learn by beginning, steering, initiating, and letting motion reveal the next step'
  }

  if (modality === 'Fixed') {
    return 'you are likely to learn by staying with a pattern long enough for loyalty, resistance, and mastery to show themselves'
  }

  if (modality === 'Mutable') {
    return 'you are likely to learn by translating, adapting, questioning, and moving between versions of the truth'
  }

  return 'you may need different modes at different times: beginning, sustaining, and adapting all have a real place in the map'
}

function describePolarity(polarity: string) {
  if (polarity === 'Yang / expressive') {
    return 'The chart may process pressure by moving outward first: speaking, acting, testing, initiating, or making contact with the world.'
  }

  if (polarity === 'Yin / receptive') {
    return 'The chart may process pressure by moving inward first: sensing, receiving, stabilizing, remembering, or waiting for the body to register what is true.'
  }

  return 'The chart asks for a conversation between outward expression and inward reception instead of making either one the only reliable mode.'
}

function describeAspectMirror(aspect: string, strongestAspect?: SynthesisAspectInput) {
  const aspectAnchor = strongestAspect
    ? ` The tightest visible pattern is ${strongestAspect.bodies} ${strongestAspect.aspect.toLowerCase()} with a ${strongestAspect.orb.toFixed(1)} degree orb.`
    : ''

  if (aspect === 'Opposition') {
    return `Relationship becomes a mirror for polarity: what feels external may be a part of the psyche asking for a more conscious place.${aspectAnchor}`
  }

  if (aspect === 'Square') {
    return `Relationship may reveal where pressure builds quickly, especially when two valid needs compete for the same room.${aspectAnchor}`
  }

  if (aspect === 'Conjunction') {
    return `Relationship can show where fused drives are powerful but hard to separate; naming each need creates more choice.${aspectAnchor}`
  }

  if (aspect === 'Trine') {
    return `Relationship may reflect natural ease and gifts that feel obvious to others before they feel fully claimed by you.${aspectAnchor}`
  }

  if (aspect === 'Sextile') {
    return `Relationship can reveal support that becomes real through participation, invitation, practice, and follow-through.${aspectAnchor}`
  }

  return `Relationship is still useful here as a reality check: it shows which chart patterns become visible in contact, not just in private reflection.${aspectAnchor}`
}

function getCallingSignal(element: string, modality: string, hasAscendant: boolean) {
  const housePhrase = hasAscendant
    ? 'Because houses are available, the life-arena layer can help locate where this direction wants practice.'
    : 'Because houses are waiting, this direction is best read through planet themes until exact time and place are available.'

  return `The calling signal points toward mature ${element.toLowerCase()} expression through ${modality.toLowerCase()} movement: make the dominant pattern useful, embodied, and accountable. ${housePhrase}`
}

function getEmotionalCue(element: string, polarity: string) {
  if (element === 'Fire') {
    return 'Regulation begins by pausing before action so instinct can become clean choice instead of urgency.'
  }

  if (element === 'Earth') {
    return 'Regulation begins by returning to the body, naming what is materially true, and taking one grounded step.'
  }

  if (element === 'Air') {
    return 'Regulation begins by reducing mental noise: choose the sentence that is actually true, then let the body catch up.'
  }

  if (element === 'Water') {
    return 'Regulation begins by giving feeling a boundary so intuition can become guidance rather than overflow.'
  }

  if (polarity === 'Yang / expressive') {
    return 'Regulation may come from slowing outward momentum enough to hear what the action is protecting.'
  }

  return 'Regulation may come from letting the inner signal become specific before asking it to make a life decision.'
}

export function buildChartSynthesis(
  metrics: SynthesisMetrics,
  hasAscendant: boolean,
  aspects: SynthesisAspectInput[] = [],
): ChartSynthesis {
  const element = getDominantLabel(metrics.elements.buckets)
  const modality = getDominantLabel(metrics.modalities.buckets)
  const polarity = getDominantLabel(metrics.polarities.buckets)
  const aspect = getDominantLabel(metrics.aspects.buckets)
  const elementNote = getBucketNote(metrics, 'elements', element)
  const modalityNote = getBucketNote(metrics, 'modalities', modality)
  const polarityNote = getBucketNote(metrics, 'polarities', polarity)
  const aspectNote = getBucketNote(metrics, 'aspects', aspect)
  const chartBasis = hasAscendant
    ? 'Because the Ascendant is calculated, the reading can include houses and time-sensitive chart emphasis with more confidence.'
    : 'Because the Ascendant is waiting, the reading stays focused on planets and keeps houses provisional.'
  const strongestAspect = aspects[0]
  const aspectPhrase =
    aspect === 'Waiting'
      ? 'no repeated major aspect tone is dominant yet'
      : `${aspect.toLowerCase()} dynamics shape how inner drives speak to each other`

  return {
    headline: `${element} ${modality} chart pattern`,
    chartThesis: `This chart appears to grow by turning ${element.toLowerCase()} temperament into mature ${modality.toLowerCase()} action without letting ${aspectPhrase} run the whole story.`,
    overview: `This synthesis is an integrated reading of the chart's repeated signals, not a verdict about identity. It combines temperament, movement style, polarity, aspect tone, and house availability into a practical map for self-awareness. ${chartBasis}`,
    dominantPattern: `The strongest repeated signal combines ${element.toLowerCase()} themes (${elementNote}) with ${modality.toLowerCase()} movement (${modalityNote}). The polarity layer adds ${polarity.toLowerCase()} emphasis (${polarityNote}), while the aspect tone is ${aspect.toLowerCase()} (${aspectNote}).`,
    howYouProcessLife: `${describePolarity(polarity)} In practice, ${describeElement(element)}, and ${describeModality(modality)}.`,
    strongestGifts: `The gift of this pattern is a reliable channel for ${element.toLowerCase()} intelligence: ${elementNote.toLowerCase()} When it is paired with ${modality.toLowerCase()} movement, insight has a way to become behavior instead of staying abstract.`,
    overusePattern: `The likely overuse pattern is leaning so hard on the dominant signature that quieter parts of the chart are treated as interruptions. ${element} can become less helpful when it is used automatically rather than consciously.`,
    relationshipMirror: describeAspectMirror(aspect, strongestAspect),
    callingSignal: getCallingSignal(element, modality, hasAscendant),
    emotionalRegulationCue: getEmotionalCue(element, polarity),
    growthEdge: getAspectGrowthEdge(aspect),
    integrationPath: `Integration means letting the dominant pattern lead without letting it monopolize the chart. Start with the strongest signal, then deliberately include its opposite: body with mind, action with reflection, instinct with responsibility, and ease with practice.`,
    integrationPractice:
      'Choose one dominant chart theme, name how it appears in ordinary behavior, and practice one concrete response before adding more interpretation. Keep it small enough to repeat for a week.',
    reflectionPrompts: [
      `Where does ${element} energy feel useful, alive, or overused right now?`,
      `What would mature ${modality} expression look like in one current decision?`,
      aspect === 'Waiting'
        ? 'Which inner drive needs more conscious participation this week?'
        : `Which ${aspect} pattern asks for more conscious participation this week?`,
    ],
  }
}
