export default function Price({ amount, className = '' }) {
  const whole = Math.floor(amount)
  const fils = Math.round((amount - whole) * 1000)
  return (
    <span className={`price ${className}`}>
      {whole}
      <span className="price-cents">
        {fils ? `.${String(fils).padStart(3, '0')} ` : ''}JD
      </span>
    </span>
  )
}
