import type { TypographyScale } from '../../../types/designSystem'

interface ScaleGuidanceProps {
  scale: TypographyScale
}

function ScaleGuidance({ scale }: ScaleGuidanceProps) {
  return (
    <div className="ds-scale-guidance">
      <h4 className="ds-swatch-grid-title">Scale Guidance</h4>
      <div className="ds-scale-guidance-items">
        <div className="ds-scale-item">
          <span className="ds-scale-label">Desktop base</span>
          <span className="ds-scale-value">{scale.desktopBase}</span>
        </div>
        <div className="ds-scale-item">
          <span className="ds-scale-label">Mobile scale factor</span>
          <span className="ds-scale-value">{scale.mobileScaleFactor}×</span>
        </div>
      </div>
      <p className="ds-scale-a11y">{scale.accessibilityGuidance}</p>
    </div>
  )
}

export default ScaleGuidance
