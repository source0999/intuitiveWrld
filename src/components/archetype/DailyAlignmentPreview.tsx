import type { DailyAlignmentCalculation } from '../../lib/archetype/calculateDailyAlignment'

type DailyAlignmentPreviewProps = {
  dailyAlignment: DailyAlignmentCalculation
}

function DailyAlignmentPreview({ dailyAlignment }: DailyAlignmentPreviewProps) {
  const moonPhaseLabel = `${dailyAlignment.moonPhase.phaseName}, ${dailyAlignment.moonPhase.illuminationPercent}% illuminated`

  return (
    <section className="daily-alignment-preview" aria-labelledby="daily-alignment-title">
      <div className="daily-alignment-heading">
        <p className="overview-kicker">Daily Alignment</p>
        <h3 id="daily-alignment-title">Today&apos;s Tone</h3>
        <span>Current sky context, not a personal prediction.</span>
      </div>

      <div className="daily-alignment-copy">
        <article>
          <p>Main Alignment</p>
          <strong>{dailyAlignment.strongestTheme}</strong>
        </article>
        <article>
          <p>Moon Phase</p>
          <strong>{moonPhaseLabel}</strong>
        </article>
      </div>

      <p>{dailyAlignment.energyTone}</p>

      <div className="choice-point">
        <p>Your Choice Point</p>
        <strong>{dailyAlignment.agencyCue}</strong>
      </div>
    </section>
  )
}

export default DailyAlignmentPreview
