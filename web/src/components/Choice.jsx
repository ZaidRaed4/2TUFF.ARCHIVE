export default function Choice({ name, value, options, onPick }) {
  return (
    <div className="boxsheet-choice" role="radiogroup">
      {options.map(([key, title, note]) => (
        <button
          key={key}
          type="button"
          role="radio"
          aria-checked={value === key}
          className={value === key ? 'is-on' : ''}
          onClick={() => onPick(name, key)}
        >
          {title}
          <small>{note}</small>
        </button>
      ))}
    </div>
  )
}
