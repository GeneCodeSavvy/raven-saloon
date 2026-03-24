import type { ReactNode } from 'react'

interface SectionProps {
  title: string
  subtitle?: string
  children: ReactNode
}

function Section({ title, subtitle, children }: SectionProps) {
  return (
    <section className="ds-section">
      <div className="ds-section-header">
        <h2 className="ds-section-title">{title}</h2>
        {subtitle && <p className="ds-section-subtitle">{subtitle}</p>}
      </div>
      <div className="ds-section-body">{children}</div>
    </section>
  )
}

export default Section
