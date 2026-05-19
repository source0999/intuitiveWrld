import type { CSSProperties } from 'react'
import type { MoonPhaseCalculation } from '../../lib/archetype/calculateMoonPhase'

type MoonPhaseWidgetProps = {
  moonPhase: MoonPhaseCalculation
}

const directionLabels = {
  waxing: 'Waxing',
  waning: 'Waning',
  turning: 'Turning point',
} as const satisfies Record<MoonPhaseCalculation['direction'], string>

function getShadowOffset(phaseAngle: number) {
  if (phaseAngle <= 180) return `${-(phaseAngle / 180) * 100}%`

  return `${((360 - phaseAngle) / 180) * 100}%`
}

function MoonPhaseWidget({ moonPhase }: MoonPhaseWidgetProps) {
  const illuminationLabel = `${moonPhase.illuminationPercent}% illuminated`
  const moonVisualStyle = {
    '--moon-shadow-offset': getShadowOffset(moonPhase.phaseAngle),
  } as CSSProperties

  return (
    <section className="moon-phase-widget" aria-labelledby="moon-phase-widget-title">
      <div
        className={`moon-phase-visual ${moonPhase.visualKey}`}
        aria-label={`${moonPhase.phaseName}, ${illuminationLabel}`}
        role="img"
        style={moonVisualStyle}
      >
        <span />
      </div>

      <div className="moon-phase-content">
        <p className="overview-kicker" id="moon-phase-widget-title">
          Current Moon Phase
        </p>
        <h3>{moonPhase.phaseName}</h3>
        <dl className="moon-phase-facts" aria-label="Moon phase details">
          <div>
            <dt>Light</dt>
            <dd>{illuminationLabel}</dd>
          </div>
          <div>
            <dt>Motion</dt>
            <dd>{directionLabels[moonPhase.direction]}</dd>
          </div>
        </dl>
        <p>{moonPhase.summary}</p>
        <strong>{moonPhase.selfActualizationCue}</strong>
      </div>
    </section>
  )
}

export default MoonPhaseWidget
