type BirthDateRequiredProps = {
  system: 'Birth Chart' | 'Human Design'
}

function BirthDateRequired({ system }: BirthDateRequiredProps) {
  return (
    <section className="required-state" aria-label={`${system} requires birth date`}>
      <p>Birth Date Needed</p>
      <h3>{system} is waiting for shared birth data.</h3>
      <span>
        Enter a birth date in Shared Input to start the profile. Life Path can calculate immediately;{' '}
        {system} will show a live-chart pending state until the chart engine is connected.
      </span>
    </section>
  )
}

export default BirthDateRequired
