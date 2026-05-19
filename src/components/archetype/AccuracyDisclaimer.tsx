type AccuracyDisclaimerProps = {
  system: 'shared-input' | 'overview' | 'astrology' | 'human-design' | 'life-path'
  hasBirthTime: boolean
  isStaticReference?: boolean
}

const titles = {
  'shared-input': 'Optional Birth Time',
  overview: 'Accuracy Window',
  astrology: 'Birth Chart Accuracy',
  'human-design': 'Human Design Accuracy',
  'life-path': 'Life Path Accuracy',
} as const

function getDisclaimerBody({
  system,
  hasBirthTime,
  isStaticReference,
}: AccuracyDisclaimerProps) {
  if (system === 'life-path') {
    return 'Life Path is calculated from birth date only, so it is not affected by missing birth time.'
  }

  if (system === 'shared-input') {
    return 'Birth time is optional. Date-based readings and Life Path can still work without it, but Rising sign, exact houses, and Human Design timing details may be approximate until a time is entered.'
  }

  const staticNote = isStaticReference
    ? ' This tab is currently using the approved static MVP chart reference, not a live ephemeris calculation from the form fields yet.'
    : ''

  if (hasBirthTime) {
    return `Birth time is included. Time-sensitive chart elements can be treated with more confidence, while all interpretations remain reflective and psychological rather than deterministic.${staticNote}`
  }

  if (system === 'astrology') {
    return `Birth time was not provided. Core sign placements can still be useful, but the Ascendant, exact houses, and house-heavy themes should be treated as provisional until an exact birth time is entered.${staticNote}`
  }

  if (system === 'human-design') {
    return `Birth time was not provided. Human Design is time-sensitive, so MVP Type, Authority, Profile, Centers, Gates, and Channels remain useful but provisional until exact time and the final engine are connected.${staticNote}`
  }

  return `Birth time was not provided. Core date-based patterns can still be useful, but time-sensitive elements may be approximate until an exact birth time is entered.${staticNote}`
}

function AccuracyDisclaimer(props: AccuracyDisclaimerProps) {
  return (
    <aside className="accuracy-disclaimer" aria-label={titles[props.system]}>
      <p>{titles[props.system]}</p>
      <span>{getDisclaimerBody(props)}</span>
    </aside>
  )
}

export default AccuracyDisclaimer
