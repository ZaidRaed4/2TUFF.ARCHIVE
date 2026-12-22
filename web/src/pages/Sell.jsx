import { useState } from 'react'
import { Link } from 'react-router-dom'
import Choice from '../components/Choice.jsx'
import BoxButton from '../box/BoxButton.jsx'
import { SendButtons, SentNotice } from '../box/SendMessage.jsx'
import { sellMessage } from '../box/order.js'
import { useSendMessage } from '../box/useSendMessage.js'
import { SHOP } from '../data/shop.js'
import './store.css'
import './sell.css'

const CONDITIONS = ['Like new', 'Good', 'Worn', 'Not working', 'Not tested']
const INCLUDED = ['Complete, with box and manual', 'Box, no manual', 'Game or console only', 'A mix of items']

const BLANK = {
  deal: 'sell',
  what: '',
  condition: 'Good',
  included: INCLUDED[0],
  price: '',
  want: '',
  name: '',
  city: SHOP.cities[0],
}

export default function Sell() {
  const [form, setForm] = useState(BLANK)
  const sender = useSendMessage(sellMessage(form))
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }))
  const ready = Boolean(form.what.trim() && form.name.trim())

  const send = (event) => {
    event.preventDefault()
    if (ready) sender.sendWhatsapp()
  }

  return (
    <div className="page sell">
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <nav className="store-tabs">
          <Link to="/store" className="store-tab">
            &larr; STORE
          </Link>
        </nav>
        <BoxButton className="sell-box-button" />
      </header>

      <div className="sell-wrap">
        <div className="sell-pitch">
          <h1 className="sell-title glow-yellow">SELL OR TRADE</h1>
          <p className="sell-text glow-white">Got old games, consoles, handhelds or cards? Tell us what you have.</p>
          <ol className="sell-steps glow-white">
            <li>Fill this in and send it to us.</li>
            <li>Add a few photos in the chat, front and back.</li>
            <li>We reply if it is something we want.</li>
          </ol>
        </div>

        <div className="sell-card">
          {sender.sent ? (
            <div className="boxsheet-body">
              <SentNotice sender={sender} noun="message" after="Add your photos in the same chat.">
                <button type="button" className="boxsheet-ghost" onClick={sender.reset}>
                  BACK TO FORM
                </button>
              </SentNotice>
            </div>
          ) : (
            <form className="boxsheet-body" onSubmit={send}>
              <Choice
                name="deal"
                value={form.deal}
                onPick={set}
                options={[
                  ['sell', 'SELL', 'For cash or CliQ'],
                  ['trade', 'TRADE', 'For something of ours'],
                ]}
              />

              <label className="boxsheet-field">
                WHAT YOU HAVE
                <textarea
                  value={form.what}
                  onChange={(e) => set('what', e.target.value)}
                  rows={3}
                  placeholder="Name, platform and region, like: God of War 2, PS2, PAL"
                />
              </label>

              <div className="boxsheet-pair">
                <label className="boxsheet-field">
                  CONDITION
                  <select value={form.condition} onChange={(e) => set('condition', e.target.value)}>
                    {CONDITIONS.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </label>
                <label className="boxsheet-field">
                  INCLUDED
                  <select value={form.included} onChange={(e) => set('included', e.target.value)}>
                    {INCLUDED.map((name) => (
                      <option key={name}>{name}</option>
                    ))}
                  </select>
                </label>
              </div>

              {form.deal === 'trade' ? (
                <label className="boxsheet-field">
                  WHAT YOU WANT (OPTIONAL)
                  <input value={form.want} onChange={(e) => set('want', e.target.value)} placeholder="Something from our store" />
                </label>
              ) : (
                <label className="boxsheet-field">
                  PRICE YOU WANT IN JD (OPTIONAL)
                  <input
                    value={form.price}
                    onChange={(e) => set('price', e.target.value)}
                    type="number"
                    min="0"
                    step="any"
                    inputMode="decimal"
                    placeholder="Or leave it for us to offer"
                  />
                </label>
              )}

              <div className="boxsheet-pair">
                <label className="boxsheet-field">
                  NAME
                  <input value={form.name} onChange={(e) => set('name', e.target.value)} placeholder="Your name" autoComplete="name" />
                </label>
                <label className="boxsheet-field">
                  CITY
                  <select value={form.city} onChange={(e) => set('city', e.target.value)}>
                    {SHOP.cities.map((city) => (
                      <option key={city}>{city}</option>
                    ))}
                  </select>
                </label>
              </div>

              <SendButtons sender={sender} ready={ready} />
              <p className="boxsheet-fine">
                {ready ? 'Sending this does not commit you to anything.' : 'Add what you have and your name to send.'}
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}
