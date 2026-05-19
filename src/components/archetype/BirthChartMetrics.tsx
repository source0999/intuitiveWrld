import type { ChartMetricBucket, ChartMetrics } from '../../lib/archetype/calculateAstrology'

type BirthChartMetricsProps = {
  metrics: ChartMetrics
}

type ChartMetricBarProps = ChartMetricBucket
type ChartMetricUnit = 'placements' | 'aspects'

function formatMetricCount(count: number, unit: ChartMetricUnit) {
  const singular = unit === 'placements' ? 'placement' : 'aspect'

  return `${count} ${count === 1 ? singular : unit}`
}

function ChartMetricBar({
  label,
  percent,
  count,
  note,
  unit,
}: ChartMetricBarProps & { unit: ChartMetricUnit }) {
  return (
    <article className="metric-bar-card">
      <div className="metric-bar-heading">
        <strong>{label}</strong>
        <span>{percent}%</span>
      </div>
      <div
        className="metric-bar-track"
        aria-label={`${label}: ${percent} percent, ${count} placements`}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
      <p>{formatMetricCount(count, unit)}</p>
      <small>{note}</small>
    </article>
  )
}

function BirthChartMetrics({ metrics }: BirthChartMetricsProps) {
  const metricGroups = [
    metrics.elements,
    metrics.modalities,
    metrics.polarities,
    metrics.aspects,
  ]

  return (
    <section className="chart-section chart-metrics" aria-labelledby="chart-snapshot-heading">
      <div className="section-heading">
        <p className="overview-kicker">Calculated Pattern</p>
        <h3 id="chart-snapshot-heading">Chart Snapshot</h3>
      </div>
      <p className="chart-section-intro">
        A simple count of the calculated placements and aspect types, used as a starting map
        before the reading moves into meaning.
      </p>

      <div className="dominant-signature-grid" aria-label="Dominant chart signatures">
        {metrics.dominantSignatures.map((signature) => (
          <article key={signature.label}>
            <p>{signature.label}</p>
            <strong>{signature.value}</strong>
            <span>{signature.note}</span>
          </article>
        ))}
      </div>

      <div className="metric-group-grid">
        {metricGroups.map((group) => (
          <article className="metric-group" key={group.title}>
            <div>
              <h4>{group.title}</h4>
              <p>{group.description}</p>
            </div>
            <div className="metric-bars">
              {group.buckets.map((bucket) => (
                <ChartMetricBar
                  key={bucket.label}
                  {...bucket}
                  unit={group.title === 'Aspect Mix' ? 'aspects' : 'placements'}
                />
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default BirthChartMetrics
