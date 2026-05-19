import type { ChartSynthesis } from '../../lib/archetype/calculateAstrology'

type BirthChartSynthesisProps = {
  synthesis: ChartSynthesis
}

function BirthChartSynthesis({ synthesis }: BirthChartSynthesisProps) {
  return (
    <section className="chart-section chart-synthesis" aria-labelledby="chart-synthesis-heading">
      <div className="section-heading">
        <p className="overview-kicker">Integrated Reading</p>
        <h3 id="chart-synthesis-heading">Whole-Chart Synthesis</h3>
      </div>

      <article className="synthesis-card">
        <div>
          <p>One Sentence Chart Thesis</p>
          <h4>{synthesis.headline}</h4>
          <span>{synthesis.chartThesis}</span>
        </div>

        <dl className="interpretation-list synthesis-list">
          <div>
            <dt>Integrated overview</dt>
            <dd>{synthesis.overview}</dd>
          </div>
          <div>
            <dt>Dominant Pattern</dt>
            <dd>{synthesis.dominantPattern}</dd>
          </div>
          <div>
            <dt>How You Process Life</dt>
            <dd>{synthesis.howYouProcessLife}</dd>
          </div>
        </dl>
      </article>

      <div className="synthesis-detail-grid">
        <article>
          <p>Strongest Gifts</p>
          <span>{synthesis.strongestGifts}</span>
        </article>
        <article>
          <p>Likely Overuse Pattern</p>
          <span>{synthesis.overusePattern}</span>
        </article>
        <article>
          <p>Relationship Mirror</p>
          <span>{synthesis.relationshipMirror}</span>
        </article>
        <article>
          <p>Calling or Direction Signal</p>
          <span>{synthesis.callingSignal}</span>
        </article>
        <article>
          <p>Emotional Regulation Cue</p>
          <span>{synthesis.emotionalRegulationCue}</span>
        </article>
        <article>
          <p>Growth Edge</p>
          <span>{synthesis.growthEdge}</span>
        </article>
      </div>

      <article className="synthesis-card synthesis-integration">
        <div>
          <p>Integration Path</p>
          <h4>Practice the pattern without becoming trapped inside it.</h4>
        </div>
        <dl className="interpretation-list synthesis-list">
          <div>
            <dt>Integration Path</dt>
            <dd>{synthesis.integrationPath}</dd>
          </div>
          <div>
            <dt>Practices</dt>
            <dd>{synthesis.integrationPractice}</dd>
          </div>
        </dl>
      </article>

      <article className="synthesis-prompts">
        <p>Reflection Prompts</p>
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
