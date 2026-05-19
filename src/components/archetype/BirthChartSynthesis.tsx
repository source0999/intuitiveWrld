import type { ChartSynthesis } from '../../lib/archetype/calculateAstrology'

type BirthChartSynthesisProps = {
  synthesis: ChartSynthesis
}

function BirthChartSynthesis({ synthesis }: BirthChartSynthesisProps) {
  return (
    <section className="chart-section chart-synthesis" aria-labelledby="chart-synthesis-heading">
      <div className="section-heading">
        <p className="overview-kicker">Whole Reading</p>
        <h3 id="chart-synthesis-heading">Whole Chart Reading</h3>
      </div>

      <article className="synthesis-card synthesis-overview">
        <div>
          <p>Your Chart Thesis</p>
          <h4>{synthesis.headline}</h4>
          <span>{synthesis.chartThesis}</span>
        </div>

        <div className="synthesis-overview-copy">
          <p>Full Chart Overview</p>
          {synthesis.profoundOverview.map((paragraph) => (
            <span key={paragraph}>{paragraph}</span>
          ))}
        </div>
      </article>

      <div className="synthesis-detail-grid">
        <article>
          <p>The Main Pattern</p>
          <span>{synthesis.mainPattern}</span>
        </article>
        <article>
          <p>Self-Actualization Path</p>
          <span>{synthesis.selfActualizationPath}</span>
        </article>
        <article>
          <p>The Gift</p>
          <span>{synthesis.naturalGift}</span>
        </article>
        <article>
          <p>The Trap</p>
          <span>{synthesis.overusePattern}</span>
        </article>
        <article>
          <p>Inner Tension</p>
          <span>{synthesis.innerTension}</span>
        </article>
        <article>
          <p>Relationship Mirror</p>
          <span>{synthesis.relationshipMirror}</span>
        </article>
        <article>
          <p>A Grounding Cue</p>
          <span>{synthesis.groundingCue}</span>
        </article>
        <article>
          <p>A Grounded Practice</p>
          <span>{synthesis.practice}</span>
        </article>
      </div>

      <article className="synthesis-card synthesis-integration">
        <div>
          <p>Final Integration</p>
          <h4>Let the pattern become a life, not a label.</h4>
        </div>
        <span>{synthesis.finalIntegration}</span>
      </article>

      <article className="synthesis-prompts">
        <p>Reflection Questions</p>
        <ol>
          {synthesis.reflectionPrompts.map((prompt) => (
            <li key={prompt}>{prompt}</li>
          ))}
        </ol>
      </article>
    </section>
  )
}

export default BirthChartSynthesis
