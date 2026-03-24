import type { DesignSystemMetadata } from '../../../types/designSystem'

interface CardHeaderProps {
  metadata: DesignSystemMetadata
}

function CardHeader({ metadata }: CardHeaderProps) {
  return (
    <header className="ds-card-header">
      <div className="ds-card-header-top">
        <h1 className="ds-card-title">{metadata.product}</h1>
        <span className="ds-version-badge">v{metadata.version}</span>
      </div>
      <p className="ds-card-notes">{metadata.notes}</p>
    </header>
  )
}

export default CardHeader
