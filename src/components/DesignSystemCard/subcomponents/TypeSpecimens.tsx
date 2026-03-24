import type { HeadingFont, BodyFont } from '../../../types/designSystem'

interface TypeSpecimensProps {
  headingFont: HeadingFont
  bodyFont: BodyFont
}

function TypeSpecimens({ headingFont, bodyFont }: TypeSpecimensProps) {
  const { h1, h2, h3 } = headingFont.examples
  const { body, small, caption } = bodyFont.examples

  return (
    <div className="ds-type-specimens">
      <h4 className="ds-swatch-grid-title">Type Specimens</h4>

      <div className="ds-specimen-group">
        <div className="ds-specimen">
          <span className="ds-specimen-meta">H1 · {h1.size} · {h1.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: headingFont['font-family'],
              fontSize: h1.size,
              fontWeight: h1.weight,
              lineHeight: h1.lineHeight,
              letterSpacing: h1.letterSpacing,
            }}
          >
            Raven Beauty Ritual
          </p>
        </div>

        <div className="ds-specimen">
          <span className="ds-specimen-meta">H2 · {h2.size} · {h2.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: headingFont['font-family'],
              fontSize: h2.size,
              fontWeight: h2.weight,
              lineHeight: h2.lineHeight,
              letterSpacing: h2.letterSpacing,
            }}
          >
            Moonlit Elegance
          </p>
        </div>

        <div className="ds-specimen">
          <span className="ds-specimen-meta">H3 · {h3.size} · {h3.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: headingFont['font-family'],
              fontSize: h3.size,
              fontWeight: h3.weight,
              lineHeight: h3.lineHeight,
              letterSpacing: h3.letterSpacing,
            }}
          >
            Premium Ritual Experience
          </p>
        </div>

        <div className="ds-specimen">
          <span className="ds-specimen-meta">Body · {body.size} · {body.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: bodyFont['font-family'],
              fontSize: body.size,
              fontWeight: body.weight,
              lineHeight: body.lineHeight,
              letterSpacing: body.letterSpacing,
            }}
          >
            Crafted for those who seek ceremony in the everyday — a beauty ritual as
            intentional as the ingredients within.
          </p>
        </div>

        <div className="ds-specimen">
          <span className="ds-specimen-meta">Small · {small.size} · {small.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: bodyFont['font-family'],
              fontSize: small.size,
              fontWeight: small.weight,
              lineHeight: small.lineHeight,
              letterSpacing: small.letterSpacing,
            }}
          >
            Ingredients sourced from heritage botanicals
          </p>
        </div>

        <div className="ds-specimen">
          <span className="ds-specimen-meta">Caption · {caption.size} · {caption.weight}</span>
          <p
            className="ds-specimen-text"
            style={{
              fontFamily: bodyFont['font-family'],
              fontSize: caption.size,
              fontWeight: caption.weight,
              lineHeight: caption.lineHeight,
              letterSpacing: caption.letterSpacing,
            }}
          >
            Limited edition — available while stock lasts
          </p>
        </div>
      </div>
    </div>
  )
}

export default TypeSpecimens
