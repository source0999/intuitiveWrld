import { useMemo } from 'react'
import type { BirthData } from '../../lib/archetype/birthData'
import { calculateDailyAlignment } from '../../lib/archetype/calculateDailyAlignment'
import { getLifePathBreakdown } from '../../lib/archetype/calculateLifePath'
import AccuracyDisclaimer from './AccuracyDisclaimer'
import BirthDateInput from './BirthDateInput'
import DailyAlignmentPreview from './DailyAlignmentPreview'
import MoonPhaseWidget from './MoonPhaseWidget'

type DailyOverviewCardProps = {
  birthData: BirthData
  dailyDate: Date
  lifePath: number | null
  onBirthDateChange: (date: string) => void
}

function getReadinessLabel(birthData: BirthData) {
  const completedFields = [birthData.date, birthData.time, birthData.placeDetails].filter(Boolean)
    .length

  if (completedFields === 3) return 'Birth profile ready'
  if (completedFields > 0) return 'Birth profile forming'
  return 'Birth profile pending'
}

function DailyOverviewCard({
  birthData,
  dailyDate,
  lifePath,
  onBirthDateChange,
}: DailyOverviewCardProps) {
  const readinessLabel = getReadinessLabel(birthData)
  const displayName = birthData.name || 'This profile'
  const lifePathBreakdown = getLifePathBreakdown(birthData.date)
  const dailyAlignment = useMemo(() => calculateDailyAlignment(dailyDate), [dailyDate])
  const dailyDateLabel = new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
  }).format(dailyDate)

  return (
    <div className="daily-overview-card">
      <div className="daily-overview-copy">
        <div className="daily-overview-copy-header">
          <div>
            <p className="overview-kicker">{readinessLabel}</p>
            <h3>{displayName}</h3>
          </div>
          <span className="daily-date-pill">{dailyDateLabel}</span>
        </div>
        <p>
          {displayName} begins with a single source of birth data. Today&apos;s dashboard is set up
          to synthesize the chart systems without turning them into noise.
        </p>
      </div>

      <AccuracyDisclaimer system="overview" hasBirthTime={Boolean(birthData.time)} />

      <div className="daily-overview-sky">
        <MoonPhaseWidget moonPhase={dailyAlignment.moonPhase} />
        <DailyAlignmentPreview dailyAlignment={dailyAlignment} />
      </div>

      <dl className="signal-grid" aria-label="Daily overview signals">
        <div>
          <dt>Life Path</dt>
          <dd>
            {lifePath ?? 'Waiting'}
            {lifePathBreakdown && <span className="signal-note">{lifePathBreakdown}</span>}
          </dd>
        </div>
        <div>
          <dt>Birth Date</dt>
          <dd>
            <label className="compact-date-field">
              <span className="sr-only">Birth date</span>
              <BirthDateInput
                value={birthData.date}
                onChange={onBirthDateChange}
                ariaLabel="Birth date for Life Path"
              />
            </label>
          </dd>
        </div>
        <div>
          <dt>Birth Time</dt>
          <dd>{birthData.time || 'Optional'}</dd>
        </div>
        <div>
          <dt>Birth Place</dt>
          <dd>
            {birthData.place || 'Optional'}
            {birthData.placeDetails && (
              <span className="signal-note">{birthData.placeDetails.timezone}</span>
            )}
          </dd>
        </div>
      </dl>
    </div>
  )
}

export default DailyOverviewCard
