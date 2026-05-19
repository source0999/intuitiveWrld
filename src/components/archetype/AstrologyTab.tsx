import { useState } from 'react'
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

function getSectionId(section: BirthChartSection) {
  return `birth-chart-${section.toLowerCase()}`
}

function AstrologyTab({ birthData }: AstrologyTabProps) {
  const astrologyCalculation = calculateAstrology(birthData)
  const [activeSection, setActiveSection] = useState<BirthChartSection>('Overview')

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
                  onClick={() => setActiveSection(section)}
                  role="tab"
                  type="button"
                >
                  {section}
                </button>
              )
            })}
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
                  This page starts with measurable chart patterns, then moves into meaning.
                  Placements are calculated from the birth data you provide; exact birth time and
                  resolved place are what make the Ascendant and houses available. The
                  interpretation is symbolic, reflective, and non-deterministic: it is a map for
                  self-awareness, not a fixed identity box or a prediction engine.
                </p>
                <p>
                  Read the page in order when you want the clearest arc. Metrics show where energy
                  gathers. Core explains the Sun, Moon, and Ascendant. Planets describe mind,
                  affection, action, growth, and maturity. Houses show life arenas when time and
                  place are exact. Aspects show relationships between inner drives. Synthesis ties
                  the whole thing together into a practical growth map.
                </p>
              </div>

              <div className="birth-chart-start-grid" aria-label="Birth Chart reading order">
                {birthChartSections.slice(1).map((section) => (
                  <button
                    aria-controls={`${getSectionId(section)}-panel`}
                    aria-label={`Open ${section} section`}
                    key={section}
                    onClick={() => setActiveSection(section)}
                    type="button"
                  >
                    <p>{section}</p>
                    <span>
                      {section === 'Metrics' &&
                        'Element, modality, polarity, and aspect patterns.'}
                      {section === 'Core' && 'Sun, Moon, and Ascendant as the chart foundation.'}
                      {section === 'Planets' &&
                        'Mercury through Saturn as lived psychological functions.'}
                      {section === 'Houses' &&
                        'Life arenas that require exact birth time and resolved place.'}
                      {section === 'Aspects' && 'Relationships between drives and growth tension.'}
                      {section === 'Synthesis' && 'The integrated reading and practice path.'}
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
                  Metrics are the chart's first sorting layer. Element balance describes
                  temperament, modality balance shows how energy starts or changes, polarity
                  balance shows inward and outward movement, and aspect mix shows the dominant
                  relationship style between calculated drives before interpretation begins.
                </p>
              </div>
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
                  The Core tab reads the Big Three as the foundation of the chart. Sun points to
                  conscious identity and life-force direction. Moon describes emotional patterning
                  and instinctive needs. Ascendant describes the interface with life and first-move
                  style, and it requires exact birth time plus resolved place.
                </p>
              </div>
              <section className="chart-section" aria-labelledby="big-three-heading">
                <div className="section-heading">
                  <p className="overview-kicker">Calculated Core</p>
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
                          <dt>Function</dt>
                          <dd>{placement.interpretation.core}</dd>
                        </div>
                        <div>
                          <dt>Gift</dt>
                          <dd>{placement.interpretation.gift}</dd>
                        </div>
                        <div>
                          <dt>Growth edge</dt>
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
                  Calculation basis: {astrologyCalculation.timeBasis}. Planets are calculated from
                  astronomy data; Ascendant requires both exact time and resolved place coordinates.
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
                  The planet list reads personal and growth functions. Mercury describes mind,
                  language, and perception. Venus describes values, affection, attraction, and
                  bonding. Mars describes drive, boundaries, action, and anger. Jupiter describes
                  expansion, faith, growth, and opportunity. Saturn describes discipline, limits,
                  responsibility, and maturity.
                </p>
              </div>
              <section className="chart-section" aria-labelledby="inner-planets-heading">
                <div className="section-heading">
                  <p className="overview-kicker">Calculated Personal Planets</p>
                  <h3 id="inner-planets-heading">Inner Planet List</h3>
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
                          <dt>Function</dt>
                          <dd>{placement.interpretation.core}</dd>
                        </div>
                        <div>
                          <dt>Gift</dt>
                          <dd>{placement.interpretation.gift}</dd>
                        </div>
                        <div>
                          <dt>Growth edge</dt>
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
                  Houses are life arenas, not personality traits. They describe where chart themes
                  tend to show up in lived experience, and they require exact birth time plus a
                  resolved birth place so the Ascendant can anchor the house framework.
                </p>
              </div>
              {astrologyCalculation.houses.length > 0 ? (
                <section className="chart-section" aria-labelledby="houses-heading">
                  <div className="section-heading">
                    <p className="overview-kicker">Calculated Houses</p>
                    <h3 id="houses-heading">Whole Sign House Framework</h3>
                  </div>
                  <div className="house-grid">
                    {astrologyCalculation.houses.map((house) => (
                      <article className="house-card" key={house.number}>
                        <p>House {house.number}</p>
                        <h4>{house.sign}</h4>
                        <strong>{house.theme}</strong>
                        <span>{house.note}</span>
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
                    place to calculate the Whole Sign House Framework.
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
                  Aspects are relationships between drives. A conjunction fuses and amplifies, an
                  opposition creates polarity and mirror work, a square creates friction and
                  skill-building, a trine shows ease and natural gift, and a sextile shows support
                  that becomes useful through participation.
                </p>
              </div>
              {astrologyCalculation.aspects.length > 0 ? (
                <section className="chart-section" aria-labelledby="aspects-heading">
                  <div className="section-heading">
                    <p className="overview-kicker">Calculated Aspects</p>
                    <h3 id="aspects-heading">Major Aspect Patterns</h3>
                  </div>
                  <div className="aspect-grid">
                    {astrologyCalculation.aspects.map((aspect) => (
                      <article className="aspect-card" key={`${aspect.bodies}-${aspect.aspect}`}>
                        <p>{aspect.bodies}</p>
                        <h4>{aspect.aspect}</h4>
                        <strong>{aspect.interpretation.title}</strong>
                        <dl className="interpretation-list compact">
                          <div>
                            <dt>Core meaning</dt>
                            <dd>{aspect.interpretation.core}</dd>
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
                    This chart can still be read through placements and metrics. Aspect cards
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
                  Synthesis is not another fragment. It gathers the chart's repeated signals into
                  an integrated reading: what seems strongest, how it may overfunction, what it
                  asks from relationships, and how to turn the pattern into a practical growth
                  path.
                </p>
              </div>
              <BirthChartSynthesis synthesis={astrologyCalculation.synthesis} />
            </section>
          )}
        </>
      )}

      {birthData.date && astrologyCalculation?.aspects.length === 0 && (
        <section className="required-state" aria-label="Deeper astrology layers pending">
          <p>Next Chart Layer Pending</p>
          <h3>Aspects are waiting for the next engine pass.</h3>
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
