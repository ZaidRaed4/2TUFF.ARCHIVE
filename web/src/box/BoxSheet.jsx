import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Choice from '../components/Choice.jsx'
import Price from '../components/Price.jsx'
import { itemPath, itemPicture } from '../data/items.js'
import { SHOP } from '../data/shop.js'
import { useBox } from './BoxContext.jsx'
import { cityFee, deliveryCost, itemsTotal, orderMessage } from './order.js'
import { SendButtons, SentNotice } from './SendMessage.jsx'
import { useSendMessage } from './useSendMessage.js'
import './box.css'

export default function BoxSheet() {
  const box = useBox()
  const { items, form } = box
  const sender = useSendMessage(orderMessage(items, form))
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
    if (ready) sender.sendWhatsapp()
  }

  return (
    <div className="boxsheet-veil" onClick={(event) => event.target === event.currentTarget && close()}>
      <div className="boxsheet" role="dialog" aria-modal="true" aria-label="Your cart">
        <div className="boxsheet-head">
          <span>YOUR CART ({items.length})</span>
          <button type="button" className="boxsheet-x" onClick={close} aria-label="Close">
            &times;
          </button>
        </div>

        {sender.sent ? (
          <div className="boxsheet-body">
            <SentNotice sender={sender} noun="order" after="We will reply to confirm. Once confirmed your items go ON HOLD for you.">
              <button
                type="button"
                className="boxsheet-ghost"
                onClick={() => {
                  box.empty()
                  close()
                }}
              >
                EMPTY MY CART
              </button>
              <button type="button" className="boxsheet-ghost" onClick={sender.reset}>
                BACK TO CART
              </button>
            </SentNotice>
          </div>
        ) : items.length === 0 ? (
          <div className="boxsheet-body">
            <p className="boxsheet-text">Your cart is empty. Hit ADD TO CART on anything you like.</p>
          </div>
        ) : (
          <form className="boxsheet-body" onSubmit={send}>
            <ul className="boxsheet-items">
              {items.map((item) => (
                <li key={item.id}>
                  <img src={itemPicture(item)} alt="" />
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
                ['delivery', 'DELIVERY', `+${cityFee(form.city)} JD, ${SHOP.deliveryTime}`],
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

            <SendButtons sender={sender} ready={ready} />
            <p className="boxsheet-fine">
              {ready ? 'Nothing is charged here. We reply to confirm your order.' : 'Add your name and phone to send.'}
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
