import type { TypographyToken } from '../../../types/designSystem'

interface TokenTableProps {
  tokens: Record<string, TypographyToken>
}

function TokenTable({ tokens }: TokenTableProps) {
  return (
    <div className="ds-token-table-wrap">
      <h4 className="ds-swatch-grid-title">Typography Tokens</h4>
      <table className="ds-token-table">
        <thead>
          <tr>
            <th>Token</th>
            <th>Font</th>
            <th>Size</th>
            <th>Weight</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(tokens).map(([name, token]) => (
            <tr key={name}>
              <td><code className="ds-token-name">{name}</code></td>
              <td>{token.font}</td>
              <td>{token.size}</td>
              <td>{token.weight}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TokenTable
