import type { ContrastPair } from '../../../types/designSystem'

interface ContrastPairGridProps {
  guidelines: string
  pairs: ContrastPair[]
}

function ContrastPairGrid({ guidelines, pairs }: ContrastPairGridProps) {
  return (
    <div className="ds-contrast-pair-grid">
      <p className="ds-contrast-guidelines">{guidelines}</p>
      <div className="ds-contrast-tiles">
        {pairs.map(({ foreground, background, ratioNote }) => (
          <div
            key={`${foreground}-${background}`}
            className="ds-contrast-tile"
            style={{ backgroundColor: background, color: foreground }}
          >
            <span className="ds-contrast-sample">Aa</span>
            <div className="ds-contrast-info">
              <span className="ds-contrast-fg">{foreground}</span>
              <span className="ds-contrast-on">on</span>
              <span className="ds-contrast-bg">{background}</span>
            </div>
            <p className="ds-contrast-note">{ratioNote}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default ContrastPairGrid
