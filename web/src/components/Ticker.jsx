export default function Ticker({ text }) {
  return (
    <div className="ticker-dock" aria-hidden="true">
      <div className="ticker">
        <span className="ticker-track" key={text}>
          {text}
        </span>
      </div>
    </div>
  )
}
