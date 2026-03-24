import type { DesignSystem } from '../../types/designSystem'
import rawData from '../../data/design_system.json'

import CardHeader from './subcomponents/CardHeader'
import Section from './subcomponents/Section'
import IntentBlock from './subcomponents/IntentBlock'
import PrimaryScaleGrid from './subcomponents/PrimaryScaleGrid'
import SwatchGrid from './subcomponents/SwatchGrid'
import ShadowPreview from './subcomponents/ShadowPreview'
import FontFamilyList from './subcomponents/FontFamilyList'
import TypeSpecimens from './subcomponents/TypeSpecimens'
import ScaleGuidance from './subcomponents/ScaleGuidance'
import ContrastPairGrid from './subcomponents/ContrastPairGrid'
import TokenTable from './subcomponents/TokenTable'
import TokenSwatchGrid from './subcomponents/TokenSwatchGrid'
import DeliverablesList from './subcomponents/DeliverablesList'

import './DesignSystemCard.css'

const data = rawData as DesignSystem

function DesignSystemCard() {
  const { metadata, colors, typography, accessibility, tokens, deliverables } = data
  const { palette } = colors

  const accentItems = [
    {
      key: palette.accent.name,
      hex: palette.accent.hex,
      contrastText: palette.accent.contrastText,
      usage: palette.accent.usage,
    },
    {
      key: palette.support.name,
      hex: palette.support.hex,
      contrastText: palette.support.contrastText,
      usage: palette.support.usage,
    },
  ]

  const neutralItems = [
    { key: 'background', hex: palette.neutral.background },
    { key: 'surface', hex: palette.neutral.surface },
    { key: 'panel', hex: palette.neutral.panel },
    { key: 'muted', hex: palette.neutral.muted },
    { key: 'border', hex: palette.neutral.border },
    { key: 'textPrimary', hex: palette.neutral.textPrimary, contrastText: '#111111' },
    { key: 'textSecondary', hex: palette.neutral.textSecondary, contrastText: '#111111' },
    { key: 'placeholder', hex: palette.neutral.placeholder, contrastText: '#111111' },
  ]

  const utilityItems = [
    { key: 'success', hex: palette.utility.success, contrastText: '#111111' },
    { key: 'warning', hex: palette.utility.warning, contrastText: '#111111' },
    { key: 'danger', hex: palette.utility.danger },
    { key: 'info', hex: palette.utility.info, contrastText: '#111111' },
  ]

  return (
    <article className="ds-card">
      <CardHeader metadata={metadata} />

      <div className="ds-card-body">
        <div className="ds-col-left">

          <Section title="Colors" subtitle={colors.intent}>
            <IntentBlock text={colors.intent} />
            <PrimaryScaleGrid primary={palette.primary} />
            <SwatchGrid title="Accent & Support" items={accentItems} />
            <SwatchGrid title="Neutral Palette" items={neutralItems} />
            <SwatchGrid title="Utility Colors" items={utilityItems} />
            <ShadowPreview shadows={palette.shadows} />
          </Section>

          <Section title="Accessibility">
            <ContrastPairGrid
              guidelines={accessibility.contrastGuidelines}
              pairs={accessibility.recommendedPairs}
            />
          </Section>

        </div>

        <div className="ds-col-right">

          <Section title="Typography" subtitle={typography.intent}>
            <IntentBlock text={typography.intent} />
            <FontFamilyList fonts={typography.fonts} />
            <TypeSpecimens
              headingFont={typography.fonts.heading}
              bodyFont={typography.fonts.body}
            />
            <ScaleGuidance scale={typography.scale} />
          </Section>

          <Section title="Tokens">
            <TokenTable tokens={tokens.typographyTokens} />
            <TokenSwatchGrid tokens={tokens.colorTokens} />
          </Section>

        </div>
      </div>

      <footer className="ds-card-footer">
        <Section title="Deliverables">
          <DeliverablesList
            included={deliverables.included}
            nextSteps={deliverables.recommendedNextSteps}
          />
        </Section>
      </footer>
    </article>
  )
}

export default DesignSystemCard
