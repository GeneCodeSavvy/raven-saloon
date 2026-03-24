interface DeliverablesListProps {
  included: string[]
  nextSteps: string[]
}

function DeliverablesList({ included, nextSteps }: DeliverablesListProps) {
  return (
    <div className="ds-deliverables">
      <div className="ds-deliverables-col">
        <h4 className="ds-swatch-grid-title">Included</h4>
        <ul className="ds-deliverables-list">
          {included.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
      <div className="ds-deliverables-col">
        <h4 className="ds-swatch-grid-title">Recommended Next Steps</h4>
        <ul className="ds-deliverables-list ds-next-steps">
          {nextSteps.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default DeliverablesList
