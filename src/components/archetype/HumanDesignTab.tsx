import type { BirthData } from '../../lib/archetype/birthData'
import { calculateHumanDesignFoundation } from '../../lib/archetype/calculateHumanDesign'
import AccuracyDisclaimer from './AccuracyDisclaimer'
import BirthDateRequired from './BirthDateRequired'

type HumanDesignTabProps = {
  birthData: BirthData
}

function HumanDesignTab({ birthData }: HumanDesignTabProps) {
  const foundation = calculateHumanDesignFoundation(birthData)

  return (
    <div className="human-design-tab">
      <AccuracyDisclaimer
        system="human-design"
        hasBirthTime={Boolean(birthData.time)}
        isStaticReference={false}
      />

      {!birthData.date && <BirthDateRequired system="Human Design" />}

      {foundation && (
        <>
          <section className="chart-section" aria-labelledby="design-foundation-heading">
            <div className="section-heading">
              <p className="overview-kicker">Calculated Foundation</p>
              <h3 id="design-foundation-heading">Human Design Input Layer</h3>
            </div>
            <div className="placement-grid">
              <article className="placement-card">
                <p>Readiness</p>
                <h4>{foundation.readinessLabel}</h4>
                <small>
                  Type, Authority, Profile, Centers, Gates, and Channels are mapped as MVP
                  foundations from the current birth/design seed model. Final planetary gate
                  mechanics stay pending until the dedicated Human Design engine is connected.
                </small>
              </article>
              <article className="placement-card">
                <p>Birth Moment</p>
                <h4>{foundation.birthMomentLabel}</h4>
                <small>Local birth moment normalized through the selected timezone.</small>
              </article>
              <article className="placement-card">
                <p>Design Moment</p>
                <h4>{foundation.designMomentLabel}</h4>
                <small>Design-side moment prepared for the final ephemeris engine pass.</small>
              </article>
            </div>
          </section>

          <section className="required-state compact" aria-label="Human Design MVP boundary">
            <p>MVP Boundary</p>
            <h3>Foundation is live; final mechanics are not.</h3>
            <span>
              This tab is no longer using a static sample chart. It derives a provisional foundation
              from your entered birth data, then clearly holds final HD mechanics for the dedicated
              ephemeris engine.
            </span>
          </section>

          <section className="chart-section" aria-labelledby="foundation-snapshot-heading">
            <div className="section-heading">
              <p className="overview-kicker">MVP Foundation Snapshot</p>
              <h3 id="foundation-snapshot-heading">Type, Authority, Profile</h3>
            </div>
            <div className="placement-grid">
              <article className="placement-card">
                <p>Type / Strategy</p>
                <h4>{foundation.typeProfile.type}</h4>
                <span>{foundation.typeProfile.strategy}</span>
                <small>{foundation.typeProfile.basis}</small>
              </article>
              <article className="placement-card">
                <p>Authority / Cue</p>
                <h4>{foundation.authorityProfile.authority}</h4>
                <span>{foundation.authorityProfile.decisionCue}</span>
                <small>{foundation.authorityProfile.basis}</small>
              </article>
              <article className="placement-card">
                <p>Profile / Lines</p>
                <h4>{foundation.profileProfile.profile}</h4>
                <span>
                  {foundation.profileProfile.consciousLine} conscious /{' '}
                  {foundation.profileProfile.unconsciousLine} unconscious
                </span>
                <small>{foundation.profileProfile.basis}</small>
              </article>
            </div>
          </section>

          <section className="chart-section" aria-labelledby="design-inputs-heading">
            <div className="section-heading">
              <p className="overview-kicker">Resolved Inputs</p>
              <h3 id="design-inputs-heading">Engine Prerequisites</h3>
            </div>
            <div className="activation-grid">
              {foundation.signals.map((signal) => (
                <article className="activation-card" key={signal.label}>
                  <p>{signal.label}</p>
                  <h4>{signal.value}</h4>
                  <span>{signal.note}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="chart-section" aria-labelledby="gate-themes-heading">
            <div className="section-heading">
              <p className="overview-kicker">MVP Gate Mapping</p>
              <h3 id="gate-themes-heading">Gate Theme Seeds</h3>
            </div>
            <div className="activation-grid">
              {foundation.gateThemes.map((gate) => (
                <article className="activation-card" key={`${gate.source}-${gate.name}`}>
                  <p>
                    {gate.source} {gate.name}
                  </p>
                  <h4>{gate.theme}</h4>
                  <strong>Line {gate.line}</strong>
                  <span>{gate.note}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="chart-section" aria-labelledby="center-themes-heading">
            <div className="section-heading">
              <p className="overview-kicker">MVP Center Mapping</p>
              <h3 id="center-themes-heading">Defined And Open Centers</h3>
            </div>
            <div className="center-grid">
              {foundation.centers.map((center) => (
                <article className={`center-card ${center.state}`} key={center.name}>
                  <div>
                    <p>{center.name}</p>
                    <strong>{center.state === 'defined' ? 'Defined' : 'Open'}</strong>
                    {center.gates.length > 0 && <small>Gates {center.gates.join(', ')}</small>}
                  </div>
                  <span>{center.note}</span>
                </article>
              ))}
            </div>
          </section>

          <section className="chart-section" aria-labelledby="channel-themes-heading">
            <div className="section-heading">
              <p className="overview-kicker">MVP Channel Mapping</p>
              <h3 id="channel-themes-heading">Channel Bridges</h3>
            </div>
            {foundation.channels.length > 0 ? (
              <div className="activation-grid channels">
                {foundation.channels.map((channel) => (
                  <article className="activation-card" key={channel.name}>
                    <p>{channel.name}</p>
                    <h4>{channel.theme}</h4>
                    <strong>{channel.state === 'complete' ? 'Complete' : 'Bridge'}</strong>
                    <span>{channel.note}</span>
                  </article>
                ))}
              </div>
            ) : (
              <section className="required-state compact" aria-label="No MVP channels seeded">
                <p>No Channel Bridge Seeded</p>
                <h3>Current gate seeds do not form a channel bridge yet.</h3>
                <span>
                  The channel layer will become more precise as the final Human Design engine adds
                  full planetary gate activations.
                </span>
              </section>
            )}
          </section>

          <section className="required-state" aria-label="Human Design chart mechanics pending">
            <p>Next Design Layer Pending</p>
            <h3>Final chart mechanics are waiting for the Human Design engine.</h3>
            <span>
              This tab now prepares birth/design moments plus MVP Type, Authority, Profile, Gate,
              Center, and Channel foundations. The next engine pass should replace seed-based gates
              with exact planetary activations, then upgrade channels, definition, and profile.
            </span>
          </section>
        </>
      )}
    </div>
  )
}

export default HumanDesignTab
