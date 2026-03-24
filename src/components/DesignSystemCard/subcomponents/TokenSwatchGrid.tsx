import type { ColorTokens } from '../../../types/designSystem'

interface TokenSwatchGridProps {
  tokens: ColorTokens
}

function TokenSwatchGrid({ tokens }: TokenSwatchGridProps) {
  return (
    <div className="ds-token-swatch-grid">
      <h4 className="ds-swatch-grid-title">Color Tokens</h4>
      <div className="ds-token-swatches">
        {Object.entries(tokens).map(([name, hex]) => (
          <div key={name} className="ds-token-swatch-item">
            <div
              className="ds-token-swatch-color"
              style={{ backgroundColor: hex }}
              aria-label={`${name}: ${hex}`}
            />
            <div className="ds-token-swatch-info">
              <span className="ds-token-swatch-name">{name}</span>
              <span className="ds-token-swatch-hex">{hex}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TokenSwatchGrid
