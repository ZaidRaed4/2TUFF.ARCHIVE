import './contact-pads.css'

const SHAPES = {
  triangle: <path d="M12 3.6 21.4 19.8H2.6z" />,
  circle: <circle cx="12" cy="12" r="8.6" />,
  cross: <path d="m4.4 4.4 15.2 15.2m0-15.2L4.4 19.6" />,
  square: <path d="M4 4h16v16H4z" />,
}

const ICONS = {
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="0.7" fill="currentColor" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.3-4a8.2 8.2 0 1 1 3 2.9z" />
      <path d="M8.5 10.5h7M8.5 13.5h4.5" />
    </>
  ),
  email: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="1.5" />
      <path d="M3.5 6.5 12 13l8.5-6.5" />
    </>
  ),
  youtube: (
    <>
      <rect x="2.5" y="5.5" width="19" height="13" rx="4" />
      <path d="M10.2 9.3v5.4l4.6-2.7z" fill="currentColor" />
    </>
  ),
}

function Pad({ icon, shape, label, value, link }) {
  const Tag = link ? 'a' : 'span'
  const props = link && {
    href: link,
    rel: 'noopener noreferrer',
    target: link.startsWith('http') ? '_blank' : undefined,
  }

  return (
    <Tag className={`chunk is-${shape}${link ? '' : ' is-soon'}`} {...props}>
      <span className="chunk-face">
        <span className="chunk-frame">
          <svg className="chunk-shape" viewBox="0 0 24 24" aria-hidden="true">
            {SHAPES[shape]}
          </svg>
        </span>
        <svg className="chunk-icon" viewBox="0 0 24 24" aria-hidden="true">
          {ICONS[icon]}
        </svg>
        <b>{label.toUpperCase()}</b>
        <span className="chunk-value">{value}</span>
      </span>
    </Tag>
  )
}

export default function ContactPads({ contacts }) {
  return (
    <ul className="chunks">
      {contacts.map((contact) => (
        <li key={contact.label}>
          <Pad {...contact} />
        </li>
      ))}
    </ul>
  )
}
