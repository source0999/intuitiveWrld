import { useEffect, useState } from 'react'
import type { BirthData } from '../../lib/archetype/birthData'
import { calculateAstrology } from '../../lib/archetype/calculateAstrology'
import AccuracyDisclaimer from './AccuracyDisclaimer'
import BirthDateRequired from './BirthDateRequired'
import BirthChartMetrics from './BirthChartMetrics'
import BirthChartSynthesis from './BirthChartSynthesis'

type AstrologyTabProps = {
  birthData: BirthData
}

const birthChartSections = [
  'Overview',
  'Metrics',
  'Core',
  'Planets',
  'Houses',
  'Aspects',
  'Synthesis',
] as const

type BirthChartSection = (typeof birthChartSections)[number]

const birthChartSectionParam = 'birthChartSection'

const sectionLabels: Record<BirthChartSection, string> = {
  Overview: 'Start Here',
  Metrics: 'Chart Pattern',
  Core: 'Core Self',
  Planets: 'Inner Drives',
  Houses: 'Life Areas',
  Aspects: 'Inner Dynamics',
  Synthesis: 'Whole Reading',
}

function getSectionId(section: BirthChartSection) {
  return `birth-chart-${section.toLowerCase()}`
}

function getSectionParamValue(section: BirthChartSection) {
  return section.toLowerCase()
}

function getSectionFromUrl(): BirthChartSection {
  if (typeof window === 'undefined') return 'Overview'

  const sectionParam = new URLSearchParams(window.location.search).get(birthChartSectionParam)
  const matchedSection = birthChartSections.find(
    (section) => getSectionParamValue(section) === sectionParam?.toLowerCase(),
  )

  return matchedSection || 'Overview'
}

function syncSectionToUrl(section: BirthChartSection) {
  if (typeof window === 'undefined') return

  const url = new URL(window.location.href)
  url.searchParams.set('dashboardTab', 'astrology')
  url.searchParams.set(birthChartSectionParam, getSectionParamValue(section))

  if (url.toString() !== window.location.href) {
    window.history.pushState({}, '', url)
  }
}

function getSectionHref(section: BirthChartSection) {
  if (typeof window === 'undefined') return `?${birthChartSectionParam}=${getSectionParamValue(section)}`

  const url = new URL(window.location.href)
  url.searchParams.set('dashboardTab', 'astrology')
  url.searchParams.set(birthChartSectionParam, getSectionParamValue(section))

  return `${url.pathname}${url.search}${url.hash}`
}

function getSectionUrl(section: BirthChartSection) {
  if (typeof window === 'undefined') return getSectionHref(section)

  const url = new URL(window.location.href)
  url.searchParams.set('dashboardTab', 'astrology')
  url.searchParams.set(birthChartSectionParam, getSectionParamValue(section))

  return url.toString()
}

type SectionUseGuideItem = {
  title: string
  copy: string
}

function SectionUseGuide({
  items,
  label,
}: {
  items: SectionUseGuideItem[]
  label: string
}) {
  return (
    <div className="section-use-grid" aria-label={label}>
      {items.map((item) => (
        <article key={item.title}>
          <p>{item.title}</p>
          <span>{item.copy}</span>
        </article>
      ))}
    </div>
  )
}

const sectionUseGuides: Record<BirthChartSection, SectionUseGuideItem[]> = {
  Overview: [
    {
      title: 'Read in layers',
      copy:
        'Start wide, then narrow in. The chart pattern gives context before the placements ask for personal reflection.',
    },
    {
      title: 'Let details talk to each other',
      copy:
        'Core Self, Inner Drives, Life Areas, and Inner Dynamics are not separate labels; they are different views of one living pattern.',
    },
    {
      title: 'End with practice',
      copy:
        'Whole Reading turns the pieces into one grounded growth map you can bring into choices, relationships, and daily behavior.',
    },
  ],
  Metrics: [
    {
      title: 'Notice repetition',
      copy:
        'Look for what repeats most: element, movement, flow, and relationship patterns. Repetition shows emphasis, not superiority.',
    },
    {
      title: 'Read bars as context',
      copy:
        'The percentages are a wide-angle lens. They help you avoid over-reading one dramatic placement as the whole chart.',
    },
    {
      title: 'Use the dominant pattern',
      copy:
        'Ask how the strongest pattern becomes a gift when conscious, and how it overworks itself when automatic.',
    },
  ],
  Core: [
    {
      title: 'Compare the anchors',
      copy:
        'Read the Sun, Moon, and Ascendant together: direction, emotional safety, and first response to life.',
    },
    {
      title: 'Watch the gap',
      copy:
        'A chart becomes useful when you notice where conscious identity, instinctive need, and outward style want different things.',
    },
    {
      title: 'Keep it alive',
      copy:
        'These are functions to practice, not fixed roles to perform. The goal is more choice, not a tighter identity box.',
    },
  ],
  Planets: [
    {
      title: 'Read each drive as a function',
      copy:
        'Mercury thinks, Venus values, Mars acts, Jupiter expands, and Saturn matures. Each one has a job in the whole system.',
    },
    {
      title: 'Look for imbalance',
      copy:
        'Notice which drive feels easy, overused, avoided, or underdeveloped. That often points to the next useful practice.',
    },
    {
      title: 'Bring it into behavior',
      copy:
        'A planet reading lands when it changes how you speak, bond, act, trust, or take responsibility in real life.',
    },
  ],
  Houses: [
    {
      title: 'Read houses as arenas',
      copy:
        'Houses show where life asks for practice: identity, money, home, creativity, relationships, work, calling, and solitude.',
    },
    {
      title: 'Use the sign as the style',
      copy:
        'The house tells the life area. The sign on that house describes the style, tension, and growth path in that area.',
    },
    {
      title: 'Stay honest about timing',
      copy:
        'Life areas need exact birth time and resolved place. Without that, the rest of the chart can still be useful.',
    },
  ],
  Aspects: [
    {
      title: 'Read the conversation',
      copy:
        'Aspects show how two drives relate: merged, mirrored, pressured, easy, or quietly supportive.',
    },
    {
      title: 'Find the skill',
      copy:
        'The point is not whether an aspect is good or bad. The point is what skill makes the relationship more conscious.',
    },
    {
      title: 'Use relationships as feedback',
      copy:
        'Inner dynamics often become visible through other people, timing, and recurring emotional patterns.',
    },
  ],
  Synthesis: [
    {
      title: 'Gather the whole pattern',
      copy:
        'This section reads the chart as one blended system instead of asking you to memorize every piece.',
    },
    {
      title: 'Look for the hinge',
      copy:
        'Pay attention to the repeated gift, the overuse pattern, and the growth move that turns insight into maturity.',
    },
    {
      title: 'Leave with one practice',
      copy:
        'Choose one reflection question or grounding cue. The reading matters most when it becomes a lived experiment.',
    },
  ],
}

function AstrologyTab({ birthData }: AstrologyTabProps) {
  const astrologyCalculation = calculateAstrology(birthData)
  const [activeSection, setActiveSection] = useState<BirthChartSection>(getSectionFromUrl)
  const [copyStatus, setCopyStatus] = useState('')

  useEffect(() => {
    const handlePopState = () => {
      setActiveSection(getSectionFromUrl())
    }

    window.addEventListener('popstate', handlePopState)

    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  function activateSection(section: BirthChartSection) {
    setActiveSection(section)
    setCopyStatus('')
    syncSectionToUrl(section)
  }

  async function copySectionLink() {
    if (!navigator.clipboard) {
      setCopyStatus('Copy from the visible section link.')
      return
    }

    try {
      await navigator.clipboard.writeText(getSectionUrl(activeSection))
      setCopyStatus(`Copied ${sectionLabels[activeSection]} section link.`)
    } catch {
      setCopyStatus('Copy from the visible section link.')
    }
  }

  return (
    <div className="astrology-tab">
      <AccuracyDisclaimer
        system="astrology"
        hasBirthTime={Boolean(birthData.time)}
        isStaticReference={false}
      />

      {!birthData.date && <BirthDateRequired system="Birth Chart" />}

      {astrologyCalculation && (
        <>
          <div
            className="birth-chart-section-tabs"
            role="tablist"
            aria-label="Birth Chart sections"
          >
            {birthChartSections.map((section) => {
              const panelId = `${getSectionId(section)}-panel`
              const tabId = `${getSectionId(section)}-tab`

              return (
                <button
                  aria-controls={panelId}
                  aria-selected={activeSection === section}
                  className={activeSection === section ? 'active' : ''}
                  id={tabId}
                  key={section}
                  onClick={() => activateSection(section)}
                  role="tab"
                  type="button"
                >
                  {sectionLabels[section]}
                </button>
              )
            })}
          </div>

          <div className="birth-chart-section-link" aria-label="Current Birth Chart section link">
            <span>Share this section</span>
            <a href={getSectionHref(activeSection)}>Section link: {sectionLabels[activeSection]}</a>
            <button onClick={() => void copySectionLink()} type="button">
              Copy link
            </button>
            <span aria-live="polite">{copyStatus}</span>
          </div>

          {activeSection === 'Overview' && (
            <section
              aria-labelledby="birth-chart-overview-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-overview-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card">
                <p className="overview-kicker">Start Here</p>
                <h3>How To Read This Chart</h3>
                <p>
                  This page reads your birth chart in layers. First it shows the broad pattern of
                  the chart: what kind of energy repeats most often. Then it moves into core self,
                  inner drives, life areas, inner dynamics, and finally a whole chart reading that
                  ties the pieces together into a developmental map.
                </p>
                <p>
                  Placements are calculated from the birth date, time, and place you provide. Exact
                  birth time and a resolved birth place are what make the Ascendant and life areas
                  available. The chart is not a fixed identity box, spiritual ranking, or
                  prediction. It is symbolic language for noticing patterns, choices, and growth
                  edges with more honesty.
                </p>
              </div>

              <SectionUseGuide
                items={sectionUseGuides.Overview}
                label="How the Birth Chart sections fit together"
              />

              <div className="chart-intro-card compact" aria-label="Astrology calculation basis">
                <p className="overview-kicker">Chart Honesty</p>
                <h3>How This Chart Was Calculated</h3>
                <p>
                  This app uses the Western tropical zodiac and Earth-centered sky positions from
                  your birth date, time, and place.
                </p>
                <dl className="calculation-basis-grid">
                  <div>
                    <dt>Zodiac</dt>
                    <dd>Tropical / Western zodiac signs.</dd>
                  </div>
                  <div>
                    <dt>Positions</dt>
                    <dd>Earth-centered positions for the Sun, Moon, and planets.</dd>
                  </div>
                  <div>
                    <dt>Houses</dt>
                    <dd>Whole Sign houses when exact birth time and resolved place are available.</dd>
                  </div>
                  <div>
                    <dt>Time Zone</dt>
                    <dd>
                      Uses the resolved place timezone when available; missing time falls back to a
                      date-based noon estimate.
                    </dd>
                  </div>
                  <div>
                    <dt>Source</dt>
                    <dd>The astronomy calculations run locally; no external astrology API is used.</dd>
                  </div>
                  <div>
                    <dt>Different Systems</dt>
                    <dd>Sidereal or Vedic charts can produce different signs and house emphases.</dd>
                  </div>
                </dl>
                <p className="technical-note">
                  Technical note: calculations use tropical geocentric ecliptic longitudes through
                  the local astronomy library. This is not a sidereal/Vedic chart and does not use
                  an external astrology API.
                </p>
              </div>

              <div className="birth-chart-start-grid" aria-label="Birth Chart reading order">
                {birthChartSections.slice(1).map((section) => (
                  <button
                    aria-controls={`${getSectionId(section)}-panel`}
                    aria-label={`Open ${sectionLabels[section]} section`}
                    key={section}
                    onClick={() => activateSection(section)}
                    type="button"
                  >
                    <p>{sectionLabels[section]}</p>
                    <span>
                      {section === 'Metrics' &&
                        'The broad energy pattern before reading every placement.'}
                      {section === 'Core' && 'Sun, Moon, and Ascendant as the chart anchors.'}
                      {section === 'Planets' &&
                        'Mercury through Saturn as inner functions and drives.'}
                      {section === 'Houses' &&
                        'Where chart themes tend to play out in real life.'}
                      {section === 'Aspects' && 'How different parts of the chart speak to each other.'}
                      {section === 'Synthesis' && 'The clearest whole-person reading and practice path.'}
                    </span>
                  </button>
                ))}
              </div>
            </section>
          )}

          {activeSection === 'Metrics' && (
            <section
              aria-labelledby="birth-chart-metrics-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-metrics-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  Before reading every placement one by one, this section looks at the shape of the
                  whole chart. It asks what kind of energy repeats, whether the chart starts,
                  steadies, or adapts, whether it moves outward or inward, and how the inner parts
                  tend to relate. These are not scores or proof of personality; they are context for
                  reading the rest of the chart with proportion.
                </p>
              </div>
              <SectionUseGuide
                items={sectionUseGuides.Metrics}
                label="How to use Chart Pattern"
              />
              <BirthChartMetrics metrics={astrologyCalculation.metrics} />
            </section>
          )}

          {activeSection === 'Core' && (
            <section
              aria-labelledby="birth-chart-core-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-core-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  The Core Self section reads the three anchors of the chart. The Sun shows life
                  direction and conscious identity. The Moon shows emotional needs and instinctive
                  safety. The Ascendant shows how you meet life first, especially when birth time
                  and place are exact. Read these as living functions, not three labels to perform.
                </p>
              </div>
              <SectionUseGuide items={sectionUseGuides.Core} label="How to use Core Self" />
              <section className="chart-section" aria-labelledby="big-three-heading">
                <div className="section-heading">
                  <p className="overview-kicker">Core Self</p>
                  <h3 id="big-three-heading">Big Three</h3>
                </div>
                <div className="placement-grid">
                  {astrologyCalculation.placements.map((placement) => (
                    <article className="placement-card" key={placement.body}>
                      <p>{placement.body}</p>
                      <h4>{placement.interpretation.title}</h4>
                      {placement.house && <span>{placement.house}</span>}
                      <dl className="interpretation-list">
                        <div>
                          <dt>Meaning</dt>
                          <dd>{placement.interpretation.core}</dd>
                        </div>
                        <div>
                          <dt>Gift</dt>
                          <dd>{placement.interpretation.gift}</dd>
                        </div>
                        <div>
                          <dt>Watch for</dt>
                          <dd>{placement.interpretation.shadow}</dd>
                        </div>
                        <div>
                          <dt>Practice</dt>
                          <dd>{placement.interpretation.growthCue}</dd>
                        </div>
                      </dl>
                      <em>{placement.accuracy.replaceAll('-', ' ')}</em>
                    </article>
                  ))}
                </div>
                <p className="calculation-note">
                  Technical note: {astrologyCalculation.timeBasis}. Zodiac basis: tropical
                  geocentric ecliptic longitudes. Ascendant requires both exact time and resolved
                  place coordinates.
                </p>
              </section>
            </section>
          )}

          {activeSection === 'Planets' && (
            <section
              aria-labelledby="birth-chart-planets-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-planets-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  These planets describe how different parts of you operate. Mercury shows how the
                  mind speaks and learns. Venus shows what you value and how you bond. Mars shows
                  action, anger, drive, and boundaries. Jupiter shows growth and faith. Saturn shows
                  discipline, limits, and maturity. The point is not to collect traits; it is to see
                  which inner function needs more conscious participation.
                </p>
              </div>
              <SectionUseGuide items={sectionUseGuides.Planets} label="How to use Inner Drives" />
              <section className="chart-section" aria-labelledby="inner-planets-heading">
                <div className="section-heading">
                  <p className="overview-kicker">Inner Drives</p>
                  <h3 id="inner-planets-heading">Planetary Drives</h3>
                </div>
                <div className="planet-list">
                  {astrologyCalculation.innerPlanets.map((placement) => (
                    <article key={placement.body}>
                      <div>
                        <p>{placement.body}</p>
                        <strong>{placement.interpretation.title}</strong>
                        {placement.house && <small>{placement.house}</small>}
                      </div>
                      <dl className="interpretation-list compact">
                        <div>
                          <dt>Meaning</dt>
                          <dd>{placement.interpretation.core}</dd>
                        </div>
                        <div>
                          <dt>Gift</dt>
                          <dd>{placement.interpretation.gift}</dd>
                        </div>
                        <div>
                          <dt>Watch for</dt>
                          <dd>{placement.interpretation.shadow}</dd>
                        </div>
                        <div>
                          <dt>Practice</dt>
                          <dd>{placement.interpretation.growthCue}</dd>
                        </div>
                      </dl>
                      <em>{placement.accuracy.replaceAll('-', ' ')}</em>
                    </article>
                  ))}
                </div>
              </section>
            </section>
          )}

          {activeSection === 'Houses' && (
            <section
              aria-labelledby="birth-chart-houses-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-houses-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  Houses show where chart energy tends to play out in real life. They are not
                  personality labels. They point to arenas like identity, money, home, creativity,
                  relationships, work, calling, community, and solitude. Life areas need an exact
                  birth time and a resolved birth place, so this section stays honest when that data
                  is missing. Use the sign on each house as the style of that life arena, then read
                  the practice question as the way to make the arena more conscious.
                </p>
              </div>
              <SectionUseGuide items={sectionUseGuides.Houses} label="How to use Life Areas" />
              {astrologyCalculation.houses.length > 0 ? (
                <section className="chart-section" aria-labelledby="houses-heading">
                  <div className="section-heading">
                    <p className="overview-kicker">Life Areas</p>
                    <h3 id="houses-heading">Whole Sign Life Areas</h3>
                  </div>
                  <div className="house-grid">
                    {astrologyCalculation.houses.map((house) => (
                      <article className="house-card" key={house.number}>
                        <p>House {house.number}</p>
                        <h4>{house.sign}</h4>
                        <strong>{house.theme}</strong>
                        <dl className="interpretation-list compact">
                          <div>
                            <dt>Life area</dt>
                            <dd>{house.meaning}</dd>
                          </div>
                          <div>
                            <dt>Why it matters</dt>
                            <dd>{house.whyItMatters}</dd>
                          </div>
                          <div>
                            <dt>Practice question</dt>
                            <dd>{house.practice}</dd>
                          </div>
                        </dl>
                      </article>
                    ))}
                  </div>
                </section>
              ) : (
                <section className="required-state" aria-label="Houses unavailable">
                  <p>House Framework Waiting</p>
                  <h3>Houses need exact time and resolved place.</h3>
                  <span>
                    The planets can still describe meaningful chart patterns, but house arenas
                    depend on the Ascendant. Add an exact birth time and select a resolved birth
                    place to calculate the Whole Sign life areas.
                  </span>
                </section>
              )}
            </section>
          )}

          {activeSection === 'Aspects' && (
            <section
              aria-labelledby="birth-chart-aspects-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-aspects-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  Aspects show how different parts of the chart speak to each other. Some parts
                  cooperate easily. Some challenge each other. Some mirror each other through
                  relationships. This is where the chart becomes less about isolated traits and more
                  about inner patterns. No aspect is a curse or a guarantee; each one describes a
                  relationship between drives that can become more conscious.
                </p>
              </div>
              <SectionUseGuide items={sectionUseGuides.Aspects} label="How to use Inner Dynamics" />
              {astrologyCalculation.aspects.length > 0 ? (
                <section className="chart-section" aria-labelledby="aspects-heading">
                  <div className="section-heading">
                    <p className="overview-kicker">Inner Dynamics</p>
                    <h3 id="aspects-heading">Major Inner Dynamics</h3>
                  </div>
                  <div className="aspect-grid">
                    {astrologyCalculation.aspects.map((aspect) => (
                      <article className="aspect-card" key={`${aspect.bodies}-${aspect.aspect}`}>
                        <p>{aspect.bodies}</p>
                        <h4>{aspect.aspect}</h4>
                        <strong>{aspect.interpretation.title}</strong>
                        <div className="aspect-drive-pair" aria-label={`${aspect.bodies} drives`}>
                          <span>
                            <b>{aspect.firstBody}</b>
                            {aspect.firstDrive}
                          </span>
                          <span>
                            <b>{aspect.secondBody}</b>
                            {aspect.secondDrive}
                          </span>
                        </div>
                        <dl className="interpretation-list compact">
                          <div>
                            <dt>Core meaning</dt>
                            <dd>{aspect.interpretation.core}</dd>
                          </div>
                          <div>
                            <dt>Why it matters</dt>
                            <dd>{aspect.interpretation.whyItMatters}</dd>
                          </div>
                          <div>
                            <dt>Gift</dt>
                            <dd>{aspect.interpretation.gift}</dd>
                          </div>
                          <div>
                            <dt>Growth edge</dt>
                            <dd>{aspect.interpretation.shadow}</dd>
                          </div>
                          <div>
                            <dt>Integration</dt>
                            <dd>{aspect.interpretation.integrationCue}</dd>
                          </div>
                        </dl>
                        <em>{aspect.orb.toFixed(1)} degree orb</em>
                      </article>
                    ))}
                  </div>
                </section>
              ) : (
                <section className="required-state" aria-label="Aspects unavailable">
                  <p>Major Aspects Waiting</p>
                  <h3>No close major aspect patterns are available yet.</h3>
                  <span>
                    This chart can still be read through placements and chart patterns. Aspect cards
                    appear when calculated chart factors form close conjunctions, oppositions,
                    squares, trines, or sextiles.
                  </span>
                </section>
              )}
            </section>
          )}

          {activeSection === 'Synthesis' && (
            <section
              aria-labelledby="birth-chart-synthesis-tab"
              className="birth-chart-tab-panel"
              id="birth-chart-synthesis-panel"
              role="tabpanel"
            >
              <div className="chart-intro-card compact">
                <p>
                  The Whole Reading is the destination, not another fragment. It gathers the chart's
                  repeated signals into plain language: the strongest pattern, the gift, the trap,
                  the relationship mirror, and the practice that helps the pattern mature. This is
                  not destiny language; it is a grounded way to turn insight into self-knowledge and
                  action.
                </p>
              </div>
              <SectionUseGuide items={sectionUseGuides.Synthesis} label="How to use Whole Reading" />
              <BirthChartSynthesis synthesis={astrologyCalculation.synthesis} />
            </section>
          )}
        </>
      )}

      {birthData.date && astrologyCalculation?.aspects.length === 0 && (
        <section className="required-state" aria-label="Deeper astrology layers pending">
          <p>Next Chart Layer Pending</p>
          <h3>Inner dynamics are waiting for more chart data.</h3>
          <span>
            The old sample chart is no longer used for entered profiles. This keeps the Birth
            Chart honest while the live calculation layer expands into aspect interpretation.
          </span>
        </section>
      )}
    </div>
  )
}

export default AstrologyTab
