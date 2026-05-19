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
  whyItMatters: string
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
  profoundOverview: string[]
  mainPattern: string
  selfActualizationPath: string
  naturalGift: string
  overusePattern: string
  innerTension: string
  relationshipMirror: string
  groundingCue: string
  practice: string
  finalIntegration: string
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

const bodyInterpretationFrames = {
  Sun: {
    core:
      'The Sun describes where vitality, identity, and conscious direction want to become more deliberate.',
    gift: 'At its best, this placement gives the life-force a clear way to shine:',
    shadow:
      'When the Sun is unconscious, identity can become performance, defensiveness, or a narrow idea of who you are:',
    practice:
      'The practice is to choose expression instead of proving yourself:',
  },
  Moon: {
    core:
      'The Moon describes emotional patterning: what feels safe, familiar, soothing, and instinctively protective.',
    gift: 'At its best, this placement gives the inner life a trustworthy language:',
    shadow:
      'When the Moon is unconscious, old needs can run present choices before you notice them:',
    practice:
      'The practice is to care for the need without letting it quietly govern everything:',
  },
  Ascendant: {
    core:
      'The Ascendant describes the first move: how you meet life, enter rooms, and instinctively orient to new experience.',
    gift: 'At its best, this placement gives your presence a clean entry point:',
    shadow:
      'When the Ascendant is unconscious, the first move can become armor or habit instead of choice:',
    practice:
      'The practice is to notice your default entrance and make it more intentional:',
  },
  Mercury: {
    core:
      'Mercury describes how the mind gathers signals, names experience, learns, speaks, and changes perspective.',
    gift: 'At its best, this placement gives perception a useful tool:',
    shadow:
      'When Mercury is unconscious, the mind can become noise, defense, or a way to avoid direct contact:',
    practice:
      'The practice is to make thought serve clarity:',
  },
  Venus: {
    core:
      'Venus describes value: what feels beautiful, worthwhile, attractive, connective, and worth protecting.',
    gift: 'At its best, this placement gives affection and discernment a clear shape:',
    shadow:
      'When Venus is unconscious, bonding can become avoidance, approval-seeking, or attachment to comfort:',
    practice:
      'The practice is to let desire reveal values without handing your center away:',
  },
  Mars: {
    core:
      'Mars describes how energy becomes action: anger, pursuit, boundaries, courage, and the ability to say yes or no.',
    gift: 'At its best, this placement gives action a clean channel:',
    shadow:
      'When Mars is unconscious, drive can become reactivity, collapse, resentment, or force:',
    practice:
      'The practice is to make action honest rather than merely urgent:',
  },
  Jupiter: {
    core:
      'Jupiter describes how the chart seeks growth, meaning, trust, perspective, and wider possibility.',
    gift: 'At its best, this placement gives growth a generous direction:',
    shadow:
      'When Jupiter is unconscious, expansion can become excess, over-certainty, or skipping the actual work:',
    practice:
      'The practice is to test faith through lived behavior:',
  },
  Saturn: {
    core:
      'Saturn describes where maturity is built: limits, discipline, fear, responsibility, and long-term integrity.',
    gift: 'At its best, this placement gives the life a structure that can hold weight:',
    shadow:
      'When Saturn is unconscious, structure can become shame, rigidity, avoidance, or fear dressed as control:',
    practice:
      'The practice is to build responsibility around a real value:',
  },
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
  const bodyFrame = bodyInterpretationFrames[body as keyof typeof bodyInterpretationFrames]
  const signInterpretation = signInterpretations[sign as keyof typeof signInterpretations]

  if (!bodyFrame || !signInterpretation) return fallbackInterpretation

  return {
    title: `${body} in ${sign}`,
    core: `${bodyFrame.core} In ${sign}, that function works through ${signInterpretation.core}. This matters because the sign shows the style of the function, not a fixed personality label.`,
    gift: `${bodyFrame.gift} ${signInterpretation.gift}.`,
    shadow: `${bodyFrame.shadow} ${signInterpretation.shadow}.`,
    growthCue: `${bodyFrame.practice} ${signInterpretation.growthCue}.`,
  }
}

export function getBodyFunction(body: string) {
  return bodyFunctions[body as keyof typeof bodyFunctions] || body.toLowerCase()
}

export function getBodyDriveSummary(body: string) {
  const summaries = {
    Sun: 'Identity, vitality, and conscious direction',
    Moon: 'Emotional needs, memory, instinct, and inner safety',
    Ascendant: 'First move, presence, entry style, and how life meets you',
    Mercury: 'Mind, language, learning, perception, and signal-gathering',
    Venus: 'Values, affection, bonding, beauty, and receptivity',
    Mars: 'Action, anger, pursuit, boundaries, and courage',
    Jupiter: 'Growth, trust, meaning, opportunity, and wider perspective',
    Saturn: 'Limits, maturity, responsibility, fear, and long-term integrity',
  } as const

  return summaries[body as keyof typeof summaries] || getBodyFunction(body)
}

export function getAspectInterpretation(aspect: string, firstBody: string, secondBody: string) {
  const aspectInterpretation =
    aspectTypeInterpretations[aspect as keyof typeof aspectTypeInterpretations]
  const firstDrive = getBodyDriveSummary(firstBody)
  const secondDrive = getBodyDriveSummary(secondBody)

  if (!aspectInterpretation) {
    return {
      title: 'Chart Relationship',
      core: `This pattern links ${firstDrive.toLowerCase()} with ${secondDrive.toLowerCase()}.`,
      gift: 'The relationship becomes useful when both drives are noticed clearly.',
      shadow: 'The pattern can become confusing when one drive is allowed to explain the whole story.',
      whyItMatters:
        'It matters because the aspect describes a relationship inside the chart, not a single isolated trait.',
      integrationCue: 'Name both parts of the pattern before deciding what it asks from you.',
    }
  }

  return {
    title: aspectInterpretation.title,
    core: `This pattern links ${firstDrive.toLowerCase()} with ${secondDrive.toLowerCase()}. ${aspectInterpretation.core}`,
    gift: aspectInterpretation.gift,
    shadow: aspectInterpretation.shadow,
    whyItMatters: `It matters because ${firstBody} and ${secondBody} are not separate stories here. The aspect shows how ${firstBody}'s ${firstDrive.toLowerCase()} and ${secondBody}'s ${secondDrive.toLowerCase()} shape one lived pattern.`,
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

function getElementLanguage(element: string) {
  if (element === 'Fire') {
    return {
      domain: 'action, courage, instinct, and creative force',
      gift: 'the ability to animate what has gone dormant, begin cleanly, and bring honest desire into motion',
      trap: 'mistaking urgency for truth, or acting so quickly that the deeper choice never gets named',
      embodiment:
        'pause long enough to feel the difference between impulse and chosen action, then move with a clean yes',
    }
  }

  if (element === 'Earth') {
    return {
      domain: 'the body, resources, craft, reality-testing, and steady follow-through',
      gift: 'the ability to make values tangible, protect what matters, and build trust through repeated action',
      trap:
        'clinging to what is familiar, or waiting for certainty so long that life cannot update you',
      embodiment:
        'return to what is materially true, choose one grounded step, and let repetition reveal the next layer',
    }
  }

  if (element === 'Air') {
    return {
      domain: 'thinking, language, ideas, perspective, and pattern recognition',
      gift: 'the ability to name connections quickly, translate complexity, and bring fresh perspective into the room',
      trap:
        'collecting signals endlessly, staying in possibility, or using analysis to avoid the body of a choice',
      embodiment:
        'choose the sentence that is actually true, then turn one insight into one visible action',
    }
  }

  if (element === 'Water') {
    return {
      domain: 'feeling, memory, intuition, bonding, and emotional depth',
      gift: 'the ability to sense what is unspoken, create emotional safety, and stay near the truth beneath the surface',
      trap:
        'absorbing more than belongs to you, protecting old pain as if it were present danger, or confusing intensity with guidance',
      embodiment:
        'give feeling a boundary, name the need underneath it, and let intuition become guidance instead of overflow',
    }
  }

  return {
    domain: 'several kinds of intelligence rather than one obvious temperament',
    gift: 'the ability to move between modes and read context before choosing a response',
    trap: 'trying to force one simple identity onto a chart that is asking for range',
    embodiment:
      'ask which part of the chart is needed now: action, steadiness, perspective, or emotional truth',
  }
}

function getModalityLanguage(modality: string) {
  if (modality === 'Cardinal') {
    return {
      movement: 'starting energy',
      gift: 'beginning, steering, initiating, and letting motion reveal the next step',
      trap: 'starting too many fires before the first one has become a hearth',
      maturity: 'initiation becomes mature when it is tied to responsibility and follow-through',
    }
  }

  if (modality === 'Fixed') {
    return {
      movement: 'steadying energy',
      gift: 'staying, deepening, protecting, and giving a pattern enough time to become real',
      trap: 'holding a shape after it has stopped serving life',
      maturity: 'steadiness becomes mature when loyalty can adapt without betraying itself',
    }
  }

  if (modality === 'Mutable') {
    return {
      movement: 'adapting energy',
      gift: 'translating, questioning, learning, and moving between perspectives',
      trap: 'changing the frame so often that no single truth gets embodied',
      maturity: 'adaptability becomes mature when it chooses a direction long enough to be changed by it',
    }
  }

  return {
    movement: 'mixed movement',
    gift: 'beginning, sustaining, and adapting as the moment requires',
    trap: 'losing the thread by trying to honor every mode at once',
    maturity: 'range becomes mature when context, not anxiety, chooses the mode',
  }
}

function getAspectLanguage(aspect: string) {
  if (aspect === 'Conjunction') {
    return {
      dynamic: 'merged drives',
      synergy:
        'two parts of the chart are so close together that they can feel like one combined instinct',
      trap: 'one drive may speak for the whole system before the other has been named',
      integration: 'separate the voices before acting, then let them cooperate deliberately',
    }
  }

  if (aspect === 'Opposition') {
    return {
      dynamic: 'mirrored needs',
      synergy:
        'two valid poles are asking to be held at the same time instead of split into self versus other',
      trap: 'one side may get projected onto relationships and treated as external pressure',
      integration: 'ask what each side protects, then make a choice that gives both a real place',
    }
  }

  if (aspect === 'Square') {
    return {
      dynamic: 'creative pressure',
      synergy:
        'two real drives create friction that can become competence when it is practiced honestly',
      trap: 'pressure may get interpreted as failure instead of a demand for skill',
      integration: 'slow the reaction and build one capacity at a time',
    }
  }

  if (aspect === 'Trine') {
    return {
      dynamic: 'natural ease',
      synergy:
        'some parts of the chart cooperate easily and may feel obvious once they are noticed',
      trap: 'ease can remain undeveloped when it is mistaken for something that needs no practice',
      integration: 'use the gift on purpose so it becomes mastery rather than background comfort',
    }
  }

  if (aspect === 'Sextile') {
    return {
      dynamic: 'available support',
      synergy:
        'some parts of the chart can help each other when you participate and make the bridge real',
      trap: 'potential may stay potential if you wait for it to activate itself',
      integration: 'take one practical action that lets the two drives collaborate',
    }
  }

  return {
    dynamic: 'subtle inner dynamics',
    synergy:
      'the chart can still be read through its placements while the aspect layer stays quieter',
    trap: 'the loudest placement may be treated as the whole story',
    integration: 'keep asking which quieter need deserves a place beside the dominant pattern',
  }
}

function describeElement(element: string) {
  const language = getElementLanguage(element)

  return `you may understand yourself best through ${language.domain}`
}

function describeModality(modality: string) {
  const language = getModalityLanguage(modality)

  return `you are likely to learn by ${language.gift}`
}

function describePolarity(polarity: string) {
  if (polarity === 'Yang / expressive') {
    return 'The chart may move outward first: speaking, acting, testing, initiating, or making contact with the world.'
  }

  if (polarity === 'Yin / receptive') {
    return 'The chart may move inward first: sensing, receiving, stabilizing, remembering, or waiting for the body to register what is true.'
  }

  return 'The chart asks for a conversation between outward expression and inward listening instead of making either one the only reliable mode.'
}

function describeAspectMirror(aspect: string, strongestAspect?: SynthesisAspectInput) {
  const aspectAnchor = strongestAspect
    ? ` The clearest example is ${strongestAspect.bodies} in a ${strongestAspect.aspect.toLowerCase()} pattern.`
    : ''

  if (aspect === 'Opposition') {
    return `Relationships may mirror two-sided needs: what seems to come from outside you may also be a part of you asking for a more conscious place.${aspectAnchor}`
  }

  if (aspect === 'Square') {
    return `Relationships may show where pressure builds quickly, especially when two real needs compete for the same room.${aspectAnchor}`
  }

  if (aspect === 'Conjunction') {
    return `Relationships may show where merged drives are powerful but hard to separate. Naming each need creates more choice.${aspectAnchor}`
  }

  if (aspect === 'Trine') {
    return `Relationships may reflect natural gifts that others notice before you fully claim them yourself.${aspectAnchor}`
  }

  if (aspect === 'Sextile') {
    return `Relationships may reveal support that becomes real through participation, invitation, practice, and follow-through.${aspectAnchor}`
  }

  return `Relationships are useful reality checks: they show which patterns become visible in contact, not only in private reflection.${aspectAnchor}`
}

function getLifeAreaContext(hasAscendant: boolean) {
  const housePhrase = hasAscendant
    ? 'Because life areas are available, this reading can place the growth pattern in concrete arenas instead of leaving it abstract.'
    : 'Because life areas are waiting, this reading stays focused on the planets and avoids pretending to know where every theme lands.'

  return housePhrase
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

function getElementHeadlineLabel(element: string) {
  if (element === 'Air' || element === 'Earth') return `An ${element}`
  return `A ${element.toLowerCase()}`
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
  const strongestAspect = aspects[0]
  const elementLanguage = getElementLanguage(element)
  const modalityLanguage = getModalityLanguage(modality)
  const aspectLanguage = getAspectLanguage(aspect)
  const lifeAreaContext = getLifeAreaContext(hasAscendant)
  const elementPlain = describeElement(element)
  const movementPlain = describeModality(modality)
  const relationshipMirror = describeAspectMirror(aspect, strongestAspect)
  const strongestAspectPhrase = strongestAspect
    ? ` The clearest current example is ${strongestAspect.bodies} ${strongestAspect.aspect.toLowerCase()}, so this is not just a mood; it is a repeated chart relationship asking for conscious handling.`
    : ''

  return {
    headline: `${getElementHeadlineLabel(element)} chart learning ${modalityLanguage.maturity}`,
    chartThesis: `This chart describes ${elementLanguage.domain} trying to become a life you can actually live. Its deepest task is not to be more ${element.toLowerCase()}; it is to let ${element.toLowerCase()} intelligence mature through ${modalityLanguage.movement}, honest relationship, and embodied choice.`,
    profoundOverview: [
      `The strongest pattern in this chart gathers around ${element.toLowerCase()} energy: ${elementLanguage.domain}. That does not make you one thing. It shows the kind of material life keeps handing you, the language your psyche uses most often, and the doorway through which growth usually enters.`,
      `The movement style is ${modality.toLowerCase()}. In practice, this means ${movementPlain}. The gift is ${modalityLanguage.gift}; the trap is ${modalityLanguage.trap}. Self-actualization here means the pattern becomes chosen, accountable, and useful rather than automatic.`,
      `${describePolarity(polarity)} In the chart pattern, that flow is described as ${polarityNote.toLowerCase()} The inner-dynamics layer adds ${aspectLanguage.dynamic}: ${aspectLanguage.synergy}. ${lifeAreaContext}`,
    ],
    mainPattern: `The chart leans toward ${elementPlain}. In plain terms, ${elementNote.toLowerCase()} It also leans toward ${modalityLanguage.movement}: ${modalityNote.toLowerCase()} The chart does not only ask what you feel or notice; it asks how that energy moves through decisions, timing, and repetition.`,
    selfActualizationPath: `The self-actualization path is to let ${element.toLowerCase()} intelligence serve a larger life instead of becoming a private loop. Autonomy asks: what is actually yours to choose? Competence asks: what skill must be built so the gift can hold weight? Relatedness asks: how does this pattern become more honest in contact with other people?`,
    naturalGift: `The natural gift is ${elementLanguage.gift}. When it works well, ${modality.toLowerCase()} movement turns that gift into a living process: ${modalityLanguage.gift}.`,
    overusePattern: `The pattern can trap itself through ${elementLanguage.trap}. It can also overuse ${modality.toLowerCase()} movement by ${modalityLanguage.trap}. The warning sign is not failure; it is repetition without awareness.`,
    innerTension: `The inner tension is ${aspectLanguage.dynamic}. ${aspectLanguage.trap}. Integration means ${aspectLanguage.integration}.${strongestAspectPhrase}`,
    relationshipMirror: `${relationshipMirror} ${aspectNote} Relationship is not treated here as proof of destiny; it is feedback about what becomes visible when the chart leaves private reflection and meets another person.`,
    groundingCue: getEmotionalCue(element, polarity),
    practice: `${elementLanguage.embodiment}. Then ask one concrete question: what would make this pattern more truthful, more skilled, and more relational today?`,
    finalIntegration: `The whole chart does not ask you to worship the strongest trait. It asks you to integrate it. Let ${element.toLowerCase()} be the doorway, ${modality.toLowerCase()} movement be the training ground, ${aspectLanguage.dynamic} be the honesty practice, and ordinary life be where the pattern proves itself.`,
    reflectionPrompts: [
      `Where does ${element.toLowerCase()} energy feel alive, and where has it become automatic?`,
      `What would ${modalityLanguage.maturity} look like in one current decision?`,
      aspect === 'Waiting'
        ? 'Which quieter inner drive needs a place beside the dominant pattern this week?'
        : `Which ${aspect.toLowerCase()} pattern is asking for integration instead of repetition this week?`,
    ],
  }
}
