import { staticReferenceProfile } from '../../lib/archetype/referenceProfile'

type CalculationUnavailableProps = {
  system: 'Birth Chart' | 'Human Design'
}

function CalculationUnavailable({ system }: CalculationUnavailableProps) {
  return (
    <section className="required-state" aria-label={`${system} live calculation unavailable`}>
      <p>Calculation Pending</p>
      <h3>{system} is waiting for the live chart engine.</h3>
      <span>
        Life Path updates from the entered date now. {system} needs a location-aware calculation
        layer before it can produce a fresh chart for this birth profile, so this tab is intentionally
        staying empty instead of showing the approved sample profile for {staticReferenceProfile.label}.
      </span>
    </section>
  )
}

export default CalculationUnavailable
