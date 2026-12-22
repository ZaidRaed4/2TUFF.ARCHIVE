import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Price from '../components/Price.jsx'
import { itemPath } from '../data/items.js'
import { SHOP } from '../data/shop.js'
import { useBox } from './BoxContext.jsx'
import { deliveryCost, instagramLink, itemsTotal, orderMessage, whatsappLink } from './order.js'
import './box.css'

function Choice({ name, value, options, onPick }) {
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

export default function BoxSheet() {
  const box = useBox()
  const { items, form } = box
  const [sent, setSent] = useState(null)
  const [copied, setCopied] = useState(false)
  const close = () => box.setOpen(false)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') box.setOpen(false)
      if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') event.stopImmediatePropagation()
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [box])

  const set = (key, value) => box.setForm((current) => ({ ...current, [key]: value }))
  const subtotal = itemsTotal(items)
  const fee = deliveryCost(form)
  const ready = items.length > 0 && form.name.trim() && form.phone.trim()

  const send = (event) => {
    event.preventDefault()
    if (!ready) return
    window.open(whatsappLink(orderMessage(items, form)), '_blank', 'noopener')
    setSent('whatsapp')
  }

  const copyOrder = async () => {
    try {
      await navigator.clipboard.writeText(orderMessage(items, form))
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  const sendInstagram = () => {
    if (!ready) return
    copyOrder()
    setSent('instagram')
  }

  return (
    <div className="boxsheet-veil" onClick={(event) => event.target === event.currentTarget && close()}>
      <div className="boxsheet" role="dialog" aria-modal="true" aria-label="Your box">
        <div className="boxsheet-head">
          <span>YOUR BOX ({items.length})</span>
          <button type="button" className="boxsheet-x" onClick={close} aria-label="Close">
            &times;
          </button>
        </div>

        {sent ? (
          <div className="boxsheet-body">
            {sent === 'whatsapp' ? (
              <>
                <p className="boxsheet-big">ORDER READY IN WHATSAPP</p>
                <p className="boxsheet-text">
                  Hit send in WhatsApp and we will reply to confirm. Once confirmed your items go ON HOLD for you.
                </p>
              </>
            ) : (
              <>
                <p className="boxsheet-big">{copied ? 'ORDER COPIED' : 'COPY YOUR ORDER'}</p>
                <p className="boxsheet-text">
                  {copied ? 'Open' : 'Copy the order below, then open'} our Instagram chat, paste it and hit send. We will
                  reply to confirm. Once confirmed your items go ON HOLD for you.
                </p>
                <textarea
                  className="boxsheet-order"
                  value={orderMessage(items, form)}
                  readOnly
                  rows={7}
                  aria-label="Your order message"
                  onFocus={(event) => event.target.select()}
                />
                <a className="boxsheet-send is-instagram" href={instagramLink()} target="_blank" rel="noopener noreferrer">
                  OPEN INSTAGRAM CHAT
                </a>
              </>
            )}
            <div className="boxsheet-row">
              {sent === 'instagram' && (
                <button type="button" className="boxsheet-ghost" onClick={copyOrder}>
                  {copied ? 'COPY AGAIN' : 'COPY ORDER'}
                </button>
              )}
              <button
                type="button"
                className="boxsheet-ghost"
                onClick={() => {
                  box.empty()
                  close()
                }}
              >
                EMPTY MY BOX
              </button>
              <button type="button" className="boxsheet-ghost" onClick={() => setSent(null)}>
                BACK TO BOX
              </button>
            </div>
          </div>
        ) : items.length === 0 ? (
          <div className="boxsheet-body">
            <p className="boxsheet-text">Your box is empty. Hit ADD TO BOX on anything you like.</p>
          </div>
        ) : (
          <form className="boxsheet-body" onSubmit={send}>
            <ul className="boxsheet-items">
              {items.map((item) => (
                <li key={item.id}>
                  <img src={item.cover} alt="" />
                  <Link to={itemPath(item)} className="boxsheet-name" onClick={close}>
                    {item.title}
                    <small>{[item.platform, item.serial].filter(Boolean).join(' • ')}</small>
                  </Link>
                  <button type="button" className="boxsheet-remove" onClick={() => box.remove(item.id)}>
                    REMOVE
                  </button>
                  <Price amount={item.price} className="boxsheet-price" />
                </li>
              ))}
            </ul>

            <div className="boxsheet-pair">
              <label className="boxsheet-field">
                NAME
                <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" autoComplete="name" />
              </label>
              <label className="boxsheet-field">
                PHONE
                <input
                  value={form.phone}
                  onChange={(e) => set('phone', e.target.value)}
                  placeholder="07X XXX XXXX"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                />
              </label>
            </div>

            <Choice
              name="get"
              value={form.get}
              onPick={set}
              options={[
                ['delivery', 'DELIVERY', `+${SHOP.deliveryFee} JD, ${SHOP.deliveryTime}`],
                ['pickup', 'PICKUP', 'Free, we set a spot'],
              ]}
            />

            {form.get === 'delivery' && (
              <label className="boxsheet-field">
                CITY
                <select value={form.city} onChange={(e) => set('city', e.target.value)}>
                  {SHOP.cities.map((city) => (
                    <option key={city}>{city}</option>
                  ))}
                </select>
              </label>
            )}

            <Choice
              name="pay"
              value={form.pay}
              onPick={set}
              options={[
                ['cash', 'CASH', form.get === 'delivery' ? 'On delivery' : 'At pickup'],
                ['cliq', 'CLIQ', 'Transfer before we send'],
              ]}
            />

            <div className="boxsheet-sum">
              <div>
                <span>Items</span>
                <Price amount={subtotal} />
              </div>
              {fee > 0 && (
                <div>
                  <span>Delivery</span>
                  <Price amount={fee} />
                </div>
              )}
              <div className="boxsheet-total">
                <span>TOTAL</span>
                <Price amount={subtotal + fee} />
              </div>
            </div>

            <div className="boxsheet-sends">
              <button type="submit" className="boxsheet-send" disabled={!ready}>
                SEND ON WHATSAPP
              </button>
              <button type="button" className="boxsheet-send is-instagram" disabled={!ready} onClick={sendInstagram}>
                SEND ON INSTAGRAM
              </button>
            </div>
            <p className="boxsheet-fine">
              {ready ? 'Nothing is charged here. We reply to confirm your order.' : 'Add your name and phone to send.'}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
