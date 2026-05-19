import type { ChartMetricBucket, ChartMetrics } from '../../lib/archetype/calculateAstrology'

type BirthChartMetricsProps = {
  metrics: ChartMetrics
}

type ChartMetricBarProps = ChartMetricBucket
type ChartMetricUnit = 'placements' | 'aspects'

const elementPatternGuides: Record<string, string> = {
  Fire:
    'A dominant Fire pattern makes action, courage, instinct, and creative risk central. The chart needs movement to feel alive; the practice is separating clean desire from urgency.',
  Earth:
    'A dominant Earth pattern makes embodiment, resources, craft, and follow-through central. The chart needs real-world proof; the practice is staying responsive rather than getting stuck.',
  Air:
    'A dominant Air pattern makes thought, language, social feedback, and pattern recognition central. Insight can arrive quickly; the practice is turning one clear idea into embodied action.',
  Water:
    'A dominant Water pattern makes feeling, memory, intuition, and bonding central. Emotional truth carries real information; the practice is giving that truth boundaries.',
  Mixed:
    'No single element dominates. The chart may need different kinds of intelligence at different times: action, grounding, perspective, and emotional truth.',
  Waiting:
    'Element dominance appears once enough calculated placements are available.',
}

const movementPatternGuides: Record<string, string> = {
  Cardinal:
    'A dominant Cardinal pattern clarifies through beginnings. The chart learns by initiating; the practice is choosing which starts deserve commitment.',
  Fixed:
    'A dominant Fixed pattern clarifies through staying power. The chart learns through loyalty and repetition; the practice is knowing when steadiness has become resistance.',
  Mutable:
    'A dominant Mutable pattern clarifies through adaptation. The chart learns by translating and revising; the practice is letting flexibility become direction.',
  Mixed:
    'No single movement style dominates. The chart may need to choose its mode by context: begin, sustain, or adapt.',
  Waiting:
    'Movement pattern appears once enough calculated placements are available.',
}

const polarityPatternGuides: Record<string, string> = {
  'Yang / expressive':
    'A dominant expressive flow processes life outwardly through speech, action, contact, and visible exchange. The chart often learns by moving; the practice is pausing long enough to know what the movement serves.',
  'Yin / receptive':
    'A dominant receptive flow processes life inwardly through sensing, receiving, remembering, and stabilizing. The chart often knows before it acts; the practice is letting the inner signal become clear enough to move.',
  Mixed:
    'No single flow dominates. The chart may need a real conversation between outward expression and inward processing.',
  Waiting:
    'Flow pattern appears once enough calculated placements are available.',
}

const relationshipPatternGuides: Record<string, string> = {
  Conjunction:
    'A dominant conjunction pattern means inner drives merge and amplify. The chart can have a strong internal signal; the practice is naming each drive before one speaks for all of them.',
  Opposition:
    'A dominant opposition pattern means inner drives mirror each other through polarity. Relationships may reveal disowned needs; the practice is holding both sides without projection.',
  Square:
    'A dominant square pattern means pressure becomes a teacher. Friction can build real skill; the practice is not treating tension as personal failure.',
  Trine:
    'A dominant trine pattern means ease is part of the chart. Natural gifts are available; the practice is using them deliberately instead of letting them stay passive.',
  Sextile:
    'A dominant sextile pattern means support is available through participation. Bridges exist; the practice is taking the small action that makes them real.',
  Mixed:
    'No single aspect pattern dominates. The chart may use several relationship styles between inner drives.',
  Waiting:
    'Relationship patterns appear when calculated placements form close major aspects.',
}

function formatMetricCount(count: number, unit: ChartMetricUnit) {
  const singular = unit === 'placements' ? 'placement' : 'aspect'

  return `${count} ${count === 1 ? singular : unit}`
}

function getSignatureValue(metrics: ChartMetrics, label: string) {
  return metrics.dominantSignatures.find((signature) => signature.label === label)?.value || 'Waiting'
}

function getPatternGuide(guides: Record<string, string>, value: string) {
  return guides[value] || guides.Mixed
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
  const dominantElement = getSignatureValue(metrics, 'Dominant Element')
  const dominantModality = getSignatureValue(metrics, 'Dominant Modality')
  const dominantPolarity = getSignatureValue(metrics, 'Dominant Polarity')
  const dominantRelationship = getSignatureValue(metrics, 'Strongest Relationship Pattern')
  const patternGuides = [
    {
      label: `Dominant Element: ${dominantElement}`,
      note: getPatternGuide(elementPatternGuides, dominantElement),
    },
    {
      label: `Dominant Movement: ${dominantModality}`,
      note: getPatternGuide(movementPatternGuides, dominantModality),
    },
    {
      label: `Dominant Flow: ${dominantPolarity}`,
      note: getPatternGuide(polarityPatternGuides, dominantPolarity),
    },
    {
      label: `Dominant Relationship Pattern: ${dominantRelationship}`,
      note: getPatternGuide(relationshipPatternGuides, dominantRelationship),
    },
  ]

  return (
    <section className="chart-section chart-metrics" aria-labelledby="chart-snapshot-heading">
      <div className="section-heading">
        <p className="overview-kicker">Chart Pattern</p>
        <h3 id="chart-snapshot-heading">Your Chart Pattern</h3>
      </div>
      <p className="chart-section-intro">
        This is the wide-angle view. It counts repeated signs and major inner dynamics so you can
        see the chart's shape before reading each placement one at a time. The highest pattern is
        not better than the others; it is the lens the chart uses most often.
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

      <div className="pattern-meaning-grid" aria-label="How to use dominant chart patterns">
        {patternGuides.map((guide) => (
          <article key={guide.label}>
            <p>{guide.label}</p>
            <span>{guide.note}</span>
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
                  unit={group === metrics.aspects ? 'aspects' : 'placements'}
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
