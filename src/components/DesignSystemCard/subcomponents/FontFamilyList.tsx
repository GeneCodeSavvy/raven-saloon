import type { HeadingFont, BodyFont, MonospaceFont } from '../../../types/designSystem'

interface FontFamilyListProps {
  fonts: {
    heading: HeadingFont
    body: BodyFont
    monospace: MonospaceFont
  }
}

interface FontRowProps {
  role: string
  fontFamily: string
  weights?: number[]
  usage: string
  fallbacks?: string
}

function FontRow({ role, fontFamily, weights, usage, fallbacks }: FontRowProps) {
  return (
    <div className="ds-font-item">
      <div className="ds-font-item-header">
        <span className="ds-font-role">{role}</span>
        {weights && (
          <span className="ds-font-weights">
            {weights.map((w) => (
              <span key={w} className="ds-weight-chip">{w}</span>
            ))}
          </span>
        )}
      </div>
      <p className="ds-font-family" style={{ fontFamily }}>{fontFamily}</p>
      {fallbacks && <p className="ds-font-fallbacks">Fallbacks: {fallbacks}</p>}
      <p className="ds-font-usage">{usage}</p>
    </div>
  )
}

function FontFamilyList({ fonts }: FontFamilyListProps) {
  return (
    <div className="ds-font-family-list">
      <FontRow
        role="Heading"
        fontFamily={fonts.heading['font-family']}
        weights={fonts.heading.weights}
        usage={fonts.heading.usage}
        fallbacks={fonts.heading.fallbacks}
      />
      <FontRow
        role="Body"
        fontFamily={fonts.body['font-family']}
        weights={fonts.body.weights}
        usage={fonts.body.usage}
        fallbacks={fonts.body.fallbacks}
      />
      <FontRow
        role="Monospace"
        fontFamily={fonts.monospace['font-family']}
        usage={fonts.monospace.usage}
      />
    </div>
  )
}

export default FontFamilyList
