const SHAPES = {
  cross: <path d="m4.4 4.4 15.2 15.2m0-15.2L4.4 19.6" />,
  circle: <circle cx="12" cy="12" r="8.6" />,
  pad: <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />,
  spin: <path d="M20 12a8 8 0 1 1-2.6-5.9M20 3v5h-5" />,
}

export default function MenuIcon({ name }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {SHAPES[name]}
    </svg>
  )
}
