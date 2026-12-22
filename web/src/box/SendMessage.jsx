import AppIcon from '../components/AppIcon.jsx'
import { instagramLink } from './order.js'
import './box.css'

export function SendButtons({ sender, ready }) {
  return (
    <div className="boxsheet-sends">
      <button type="submit" className="boxsheet-send" disabled={!ready}>
        <AppIcon name="whatsapp" />
        <span>
          SEND ON <b>WHATSAPP</b>
        </span>
      </button>
      <button type="button" className="boxsheet-send is-instagram" disabled={!ready} onClick={sender.sendInstagram}>
        <AppIcon name="instagram" />
        <span>
          SEND ON <b>INSTAGRAM</b>
        </span>
      </button>
    </div>
  )
}

export function SentNotice({ sender, noun, after, children }) {
  const { sent, copied, message, copy } = sender
  const name = noun.toUpperCase()

  return (
    <>
      {sent === 'whatsapp' ? (
        <>
          <p className="boxsheet-big">{name} READY IN WHATSAPP</p>
          <p className="boxsheet-text">Hit send in WhatsApp. {after}</p>
        </>
      ) : (
        <>
          <p className="boxsheet-big">{copied ? `${name} COPIED` : `COPY YOUR ${name}`}</p>
          <p className="boxsheet-text">
            {copied ? 'Open' : `Copy the ${noun} below, then open`} our Instagram chat, paste it and hit send. {after}
          </p>
          <textarea
            className="boxsheet-order"
            value={message}
            readOnly
            rows={7}
            aria-label={`Your ${noun} message`}
            onFocus={(event) => event.target.select()}
          />
          <a className="boxsheet-send is-instagram" href={instagramLink()} target="_blank" rel="noopener noreferrer">
            <AppIcon name="instagram" />
            <b>OPEN INSTAGRAM CHAT</b>
          </a>
        </>
      )}
      <div className="boxsheet-row">
        {sent === 'instagram' && (
          <button type="button" className="boxsheet-ghost" onClick={copy}>
            {copied ? 'COPY AGAIN' : `COPY ${name}`}
          </button>
        )}
        {children}
      </div>
    </>
  )
}
