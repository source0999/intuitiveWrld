export type LifePathProfile = {
  number: number
  title: string
  summary: string
  strengths: string[]
  practices: string[]
}

export const lifePathProfiles: Record<number, LifePathProfile> = {
  1: {
    number: 1,
    title: 'The Initiator',
    summary:
      'Life Path 1 works through self-direction, originality, courage, and the willingness to begin before the whole path is visible.',
    strengths: ['Initiative', 'Independence', 'Creative will', 'Decisive action'],
    practices: ['Lead without isolating', 'Let feedback refine the vision', 'Finish what you start'],
  },
  2: {
    number: 2,
    title: 'The Harmonizer',
    summary:
      'Life Path 2 works through sensitivity, cooperation, emotional intelligence, and the ability to notice what is happening between people.',
    strengths: ['Diplomacy', 'Attunement', 'Patience', 'Relational intelligence'],
    practices: ['Name your own needs', 'Avoid disappearing into others', 'Trust quiet influence'],
  },
  3: {
    number: 3,
    title: 'The Expressive',
    summary:
      'Life Path 3 works through voice, creativity, humor, emotional expression, and the ability to turn experience into something shareable.',
    strengths: ['Communication', 'Creative play', 'Social warmth', 'Imagination'],
    practices: ['Give ideas structure', 'Tell the truth beneath the performance', 'Protect creative consistency'],
  },
  4: {
    number: 4,
    title: 'The Builder',
    summary:
      'Life Path 4 works through structure, devotion, practical skill, and the steady transformation of effort into something durable.',
    strengths: ['Discipline', 'Reliability', 'Systems thinking', 'Craft'],
    practices: ['Stay flexible under pressure', 'Rest before resentment builds', 'Let stability support aliveness'],
  },
  5: {
    number: 5,
    title: 'The Liberator',
    summary:
      'Life Path 5 works through change, experimentation, adaptability, and the search for freedom that does not abandon responsibility.',
    strengths: ['Adaptability', 'Curiosity', 'Persuasion', 'Movement'],
    practices: ['Choose freedom with follow-through', 'Ground before reacting', 'Turn variety into wisdom'],
  },
  6: {
    number: 6,
    title: 'The Steward',
    summary:
      'Life Path 6 works through care, responsibility, beauty, repair, and the desire to make life more coherent for the people and places it loves.',
    strengths: ['Caregiving', 'Aesthetic sense', 'Accountability', 'Repair'],
    practices: ['Do not confuse love with overfunctioning', 'Let support be mutual', 'Release perfectionism'],
  },
  7: {
    number: 7,
    title: 'The Investigator',
    summary:
      'Life Path 7 works through depth, study, pattern recognition, solitude, and the instinct to understand what sits beneath the obvious surface.',
    strengths: ['Research depth', 'Intuition', 'Discernment', 'Independent thought'],
    practices: ['Protect quiet time', 'Share findings selectively', 'Let trust build through evidence'],
  },
  8: {
    number: 8,
    title: 'The Strategist',
    summary:
      'Life Path 8 works through power, stewardship, ambition, material intelligence, and the lesson of using influence with integrity.',
    strengths: ['Leadership', 'Strategy', 'Resource management', 'Resilience'],
    practices: ['Define success on your own terms', 'Use power transparently', 'Balance ambition with embodiment'],
  },
  9: {
    number: 9,
    title: 'The Humanitarian',
    summary:
      'Life Path 9 works through compassion, perspective, endings, service, and the ability to hold the wider human story without losing the self.',
    strengths: ['Compassion', 'Perspective', 'Creative service', 'Emotional breadth'],
    practices: ['Complete what is complete', 'Keep boundaries around rescue impulses', 'Make service sustainable'],
  },
  11: {
    number: 11,
    title: 'The Intuitive Signal',
    summary:
      'Life Path 11 works through heightened perception, inspiration, nervous sensitivity, and the task of grounding insight into clear expression.',
    strengths: ['Vision', 'Intuition', 'Inspiration', 'Symbolic perception'],
    practices: ['Ground the nervous system', 'Translate insight simply', 'Avoid living only in intensity'],
  },
  22: {
    number: 22,
    title: 'The Master Builder',
    summary:
      'Life Path 22 works through large-scale structure, practical vision, responsibility, and the challenge of building something useful from a big pattern.',
    strengths: ['Long-range vision', 'Execution', 'Systems leadership', 'Practical imagination'],
    practices: ['Build in phases', 'Delegate without abandoning standards', 'Protect the body from pressure'],
  },
  33: {
    number: 33,
    title: 'The Devotional Teacher',
    summary:
      'Life Path 33 works through compassionate service, teaching, repair, and the responsibility to love without self-erasure.',
    strengths: ['Teaching', 'Compassionate leadership', 'Healing presence', 'Devotion'],
    practices: ['Keep care reciprocal', 'Avoid martyrdom', 'Let service have structure'],
  },
}

export const defaultLifePathProfile: LifePathProfile = {
  number: 0,
  title: 'Life Path',
  summary:
    'Enter a birth date to calculate the Life Path number and unlock the interpretation panel.',
  strengths: ['Date-based calculation'],
  practices: ['Use MM/DD/YYYY in Birth Date'],
}
