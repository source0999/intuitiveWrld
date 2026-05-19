import type { DailyAlignmentCalculation } from '../../lib/archetype/calculateDailyAlignment'

type DailyAlignmentPreviewProps = {
  dailyAlignment: DailyAlignmentCalculation
}

function DailyAlignmentPreview({ dailyAlignment }: DailyAlignmentPreviewProps) {
  const moonPhaseLabel = `${dailyAlignment.moonPhase.phaseName}, ${dailyAlignment.moonPhase.illuminationPercent}% illuminated`

  return (
    <section className="daily-alignment-preview" aria-labelledby="daily-alignment-title">
      <div className="daily-alignment-heading">
        <p className="overview-kicker">Daily Practice</p>
        <h3 id="daily-alignment-title">Today&apos;s Growth Cue</h3>
        <span>Current sky context translated into a self-actualization prompt.</span>
      </div>

      <div className="daily-alignment-copy">
        <article>
          <p>Learning Focus</p>
          <strong>{dailyAlignment.strongestTheme}</strong>
        </article>
        <article>
          <p>Moon Phase</p>
          <strong>{moonPhaseLabel}</strong>
        </article>
      </div>

      <p>{dailyAlignment.energyTone}</p>

      <div className="choice-point">
        <p>Practice Today</p>
        <strong>{dailyAlignment.agencyCue}</strong>
      </div>
    </section>
  )
}

export default DailyAlignmentPreview
