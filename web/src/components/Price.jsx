export default function Price({ cents, className = '' }) {
  const dollars = Math.floor(cents / 100)
  const rest = String(cents % 100).padStart(2, '0')
  return (
    <span className={`price ${className}`}>
      ${dollars}
      <span className="price-cents">{rest}</span>
    </span>
  )
}
