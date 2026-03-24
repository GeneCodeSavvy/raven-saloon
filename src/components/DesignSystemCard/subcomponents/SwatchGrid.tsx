interface SwatchItem {
  key: string
  hex: string
  contrastText?: string
  usage?: string
}

interface SwatchGridProps {
  title: string
  items: SwatchItem[]
}

function SwatchGrid({ title, items }: SwatchGridProps) {
  return (
    <div className="ds-swatch-grid">
      <h4 className="ds-swatch-grid-title">{title}</h4>
      <div className="ds-swatch-grid-items">
        {items.map(({ key, hex, contrastText, usage }) => (
          <div
            key={key}
            className="ds-swatch-item"
            style={{ backgroundColor: hex }}
            aria-label={`${key}: ${hex}`}
            title={usage}
          >
            <span
              className="ds-swatch-item-label"
              style={{ color: contrastText ?? '#EFEFF0' }}
            >
              <span className="ds-swatch-key">{key}</span>
              <span className="ds-swatch-hex">{hex}</span>
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default SwatchGrid
