import type { Shadows } from '../../../types/designSystem'

interface ShadowPreviewProps {
  shadows: Shadows
}

function ShadowPreview({ shadows }: ShadowPreviewProps) {
  return (
    <div className="ds-shadow-preview">
      <h4 className="ds-swatch-grid-title">Shadows</h4>
      <div className="ds-shadow-boxes">
        <div className="ds-shadow-item">
          <div
            className="ds-shadow-box"
            style={{ boxShadow: `0 10px 30px ${shadows.elevationLight}` }}
          />
          <span className="ds-shadow-label">Elevation Light</span>
          <span className="ds-shadow-value">{shadows.elevationLight}</span>
        </div>
        <div className="ds-shadow-item">
          <div
            className="ds-shadow-box"
            style={{ boxShadow: `0 10px 30px ${shadows.elevationHeavy}` }}
          />
          <span className="ds-shadow-label">Elevation Heavy</span>
          <span className="ds-shadow-value">{shadows.elevationHeavy}</span>
        </div>
      </div>
    </div>
  )
}

export default ShadowPreview
