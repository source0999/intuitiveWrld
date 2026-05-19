import { getLifePathBreakdown } from '../../lib/archetype/calculateLifePath'
import { defaultLifePathProfile, lifePathProfiles } from '../../lib/archetype/lifePathProfiles'
import AccuracyDisclaimer from './AccuracyDisclaimer'
import BirthDateInput from './BirthDateInput'

type LifePathTabProps = {
  birthDate: string
  lifePath: number | null
  onBirthDateChange: (date: string) => void
}

function LifePathTab({ birthDate, lifePath, onBirthDateChange }: LifePathTabProps) {
  const breakdown = getLifePathBreakdown(birthDate)
  const profile = lifePath ? lifePathProfiles[lifePath] ?? defaultLifePathProfile : defaultLifePathProfile

  return (
    <div className="life-path-tab">
      <AccuracyDisclaimer system="life-path" hasBirthTime={false} />

      <section className="life-path-hero" aria-label="Life Path result">
        <div>
          <p className="overview-kicker">Date-Based Number</p>
          <h3>{lifePath ? `Life Path ${lifePath}` : 'Waiting For Birth Date'}</h3>
          {breakdown && <span>{breakdown}</span>}
        </div>
        <label>
          Birth date
          <BirthDateInput
            value={birthDate}
            onChange={onBirthDateChange}
            ariaLabel="Birth date for Life Path tab"
          />
        </label>
      </section>

      <section className="chart-section" aria-labelledby="life-path-profile-heading">
        <div className="section-heading">
          <p className="overview-kicker">Interpretation</p>
          <h3 id="life-path-profile-heading">{profile.title}</h3>
        </div>
        <p className="interpretation-copy">{profile.summary}</p>
      </section>

      <section className="life-path-lists" aria-label="Life Path guidance">
        <article>
          <p>Strengths</p>
          <ul>
            {profile.strengths.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
        <article>
          <p>Practices</p>
          <ul>
            {profile.practices.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </article>
      </section>
    </div>
  )
}

export default LifePathTab
