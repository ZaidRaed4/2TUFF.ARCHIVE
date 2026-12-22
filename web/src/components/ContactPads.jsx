import AppIcon from './AppIcon.jsx'
import './contact-pads.css'

const SHAPES = {
  triangle: <path d="M12 3.6 21.4 19.8H2.6z" />,
  circle: <circle cx="12" cy="12" r="8.6" />,
  cross: <path d="m4.4 4.4 15.2 15.2m0-15.2L4.4 19.6" />,
  square: <path d="M4 4h16v16H4z" />,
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
        <AppIcon name={icon} className="chunk-icon" />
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
