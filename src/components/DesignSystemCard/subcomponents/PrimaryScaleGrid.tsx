import type { PrimaryColor } from '../../../types/designSystem'

interface PrimaryScaleGridProps {
  primary: PrimaryColor
}

const STEPS = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const

function PrimaryScaleGrid({ primary }: PrimaryScaleGridProps) {
  return (
    <div className="ds-primary-scale">
      <div className="ds-primary-scale-meta">
        <span className="ds-swatch-name">{primary.name}</span>
        <p className="ds-swatch-description">{primary.description}</p>
        <p className="ds-swatch-usage">{primary.usage}</p>
      </div>
      <div className="ds-primary-scale-grid">
        {STEPS.map((step) => {
          const hex = primary[step]
          const isLight = parseInt(step) <= 300
          return (
            <div
              key={step}
              className="ds-scale-swatch"
              style={{ backgroundColor: hex }}
              aria-label={`${primary.name} ${step}: ${hex}`}
            >
              <span
                className="ds-scale-swatch-label"
                style={{ color: isLight ? '#111111' : primary.contrastText }}
              >
                <span className="ds-scale-step">{step}</span>
                <span className="ds-scale-hex">{hex}</span>
              </span>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default PrimaryScaleGrid
