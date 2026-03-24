interface IntentBlockProps {
  text: string
}

function IntentBlock({ text }: IntentBlockProps) {
  return <p className="ds-intent-block">{text}</p>
}

export default IntentBlock
