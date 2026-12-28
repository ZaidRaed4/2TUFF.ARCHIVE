import { useEffect, useState } from 'react'
import { CONDITIONS } from '../data/conditions.js'
import { ITEMS, itemPath, soldLabel } from '../data/items.js'
import { showChanges, useStockVersion } from '../data/stock.js'
import './admin.css'

const FILTERS = [
  ['all', 'ALL', () => true],
  ['sale', 'FOR SALE', (item) => !item.hidden && !item.soldOn && !item.onHold],
  ['hold', 'ON HOLD', (item) => !item.hidden && !item.soldOn && item.onHold],
  ['sold', 'SOLD', (item) => !item.hidden && item.soldOn],
  ['hidden', 'HIDDEN', (item) => item.hidden],
]

const thisMonth = () => new Date().toLocaleDateString('sv').slice(0, 7)

const STATUSES = [
  ['sale', 'FOR SALE', () => ({ onHold: null, soldOn: null }), 'is for sale'],
  ['hold', 'ON HOLD', () => ({ onHold: true, soldOn: null }), 'is on hold'],
  ['sold', 'SOLD', () => ({ onHold: null, soldOn: thisMonth() }), 'is sold and in the Archive'],
]

const statusOf = (item) => (item.soldOn ? 'sold' : item.onHold ? 'hold' : 'sale')
const valuesOf = ({ price, condition, conditionNote, onHold, soldOn, hidden }) => ({
  price,
  condition,
  conditionNote: conditionNote ?? null,
  onHold: onHold ?? null,
  soldOn: soldOn ?? null,
  hidden: hidden ?? null,
})

async function save(id, fields) {
  let response
  try {
    response = await fetch(`/admin/api/items/${id}`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(fields),
      redirect: 'manual',
    })
  } catch {
    throw new Error('No connection. Nothing was changed.')
  }
  // Cloudflare answers with its login page once the sign-in runs out.
  if (response.type === 'opaqueredirect' || response.status === 401 || response.status === 403) {
    throw new Error('You are signed out. Reload the page to sign in again. Nothing was changed.')
  }
  const body = await response.json().catch(() => ({}))
  if (!response.ok) throw new Error(`${body.error ?? 'Something went wrong'}. Nothing was changed.`)
  showChanges(body)
}

function ItemCard({ item, busy, onSave }) {
  const [price, setPrice] = useState(String(item.price ?? ''))
  const [condition, setCondition] = useState(item.condition ?? '')
  const [note, setNote] = useState(item.conditionNote ?? '')

  useEffect(() => {
    setPrice(String(item.price ?? ''))
    setCondition(item.condition ?? '')
    setNote(item.conditionNote ?? '')
  }, [item.price, item.condition, item.conditionNote])

  const amount = Number(price.replace(',', '.'))
  const priceOk = price.trim() !== '' && amount > 0 && amount <= 9999
  const ready = priceOk && condition !== ''
  const changed = amount !== (item.price ?? 0) || condition !== (item.condition ?? '') || note.trim() !== (item.conditionNote ?? '')
  const status = statusOf(item)

  const submit = (event) => {
    event.preventDefault()
    if (ready && changed) onSave(item, { price: amount, condition, conditionNote: note.trim() || null }, 'is updated')
  }

  return (
    <li className={`admin-item is-${status}${item.hidden ? ' is-hidden' : ''}`}>
      <div className="admin-top">
        <img src={item.cover} alt="" loading="lazy" />
        <div>
          <h2>{item.title}</h2>
          <p>
            {[item.platform, item.price ? `${item.price} JD` : 'no price', item.condition ?? 'no condition'].join(', ')}
            {item.soldOn && `, sold ${soldLabel(item)}`}
          </p>
          {item.hidden ? (
            <p className="admin-hidden">Hidden from customers</p>
          ) : (
            <a href={itemPath(item)} target="_blank" rel="noreferrer">
              See it on the site
            </a>
          )}
        </div>
      </div>

      <div className="admin-show" role="group" aria-label={`Show or hide ${item.title}`}>
        <button
          type="button"
          aria-pressed={!item.hidden}
          disabled={busy}
          onClick={() => item.hidden && onSave(item, { hidden: null }, 'is showing on the site')}
        >
          SHOW
        </button>
        <button
          type="button"
          aria-pressed={Boolean(item.hidden)}
          disabled={busy}
          onClick={() => !item.hidden && onSave(item, { hidden: true }, 'is hidden')}
        >
          HIDE
        </button>
      </div>

      <div className="admin-status" role="group" aria-label={`Status of ${item.title}`}>
        {STATUSES.map(([key, name, fields, done]) => (
          <button
            key={key}
            type="button"
            className={`is-${key}`}
            aria-pressed={status === key}
            disabled={busy || (key !== 'sold' && !item.price)}
            onClick={() => status !== key && onSave(item, fields(), done)}
          >
            {name}
          </button>
        ))}
      </div>

      <form className="admin-form" onSubmit={submit}>
        <label>
          PRICE IN JD
          <input value={price} onChange={(e) => setPrice(e.target.value)} inputMode="decimal" autoComplete="off" aria-invalid={!priceOk} />
        </label>
        <label>
          CONDITION
          <select value={condition} onChange={(e) => setCondition(e.target.value)}>
            {!item.condition && <option value="">Pick one</option>}
            {CONDITIONS.map(([name, meaning]) => (
              <option key={name} value={name}>
                {name}: {meaning}
              </option>
            ))}
          </select>
        </label>
        <label className="admin-note">
          NOTE (OPTIONAL)
          <input value={note} onChange={(e) => setNote(e.target.value)} maxLength={80} placeholder="Light scratches on disc" autoComplete="off" />
        </label>
        {changed && (
          <button type="submit" className="admin-save" disabled={busy || !ready}>
            {!priceOk ? 'CHECK THE PRICE' : ready ? 'SAVE CHANGES' : 'PICK A CONDITION'}
          </button>
        )}
      </form>
    </li>
  )
}

export default function Admin() {
  useStockVersion()
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const [message, setMessage] = useState(null)

  useEffect(() => {
    document.title = '2TUFF store control'
  }, [])

  const onSave = async (item, fields, done) => {
    const before = valuesOf(item)
    const undo = Object.fromEntries(Object.keys(fields).map((key) => [key, before[key]]))
    setBusy(true)
    try {
      await save(item.id, fields)
      setMessage({ text: `${item.title} ${done}.`, undo: done === 'is back to how it was' ? null : () => onSave(item, undo, 'is back to how it was') })
    } catch (error) {
      setMessage({ text: error.message, bad: true })
    } finally {
      setBusy(false)
    }
  }

  const inFilter = FILTERS.find(([key]) => key === filter)[2]
  const words = query.trim().toLowerCase().split(/\s+/)
  const items = ITEMS.filter((item) => inFilter(item) && words.every((word) => `${item.title} ${item.platform}`.toLowerCase().includes(word)))

  return (
    <div className="admin">
      <header>
        <h1>
          2TUFF <span>STORE CONTROL</span>
        </h1>
        <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Find an item" aria-label="Find an item" />
        <div className="admin-filters" role="group" aria-label="Show">
          {FILTERS.map(([key, name, test]) => (
            <button key={key} type="button" aria-pressed={filter === key} onClick={() => setFilter(key)}>
              {name} {ITEMS.filter(test).length}
            </button>
          ))}
        </div>
      </header>

      {items.length ? (
        <ul>
          {items.map((item) => (
            <ItemCard key={item.id} item={item} busy={busy} onSave={onSave} />
          ))}
        </ul>
      ) : (
        <p className="admin-none">Nothing here.</p>
      )}

      <div className="admin-message" role="status">
        {message && (
          <div className={message.bad ? 'is-bad' : ''}>
            <span>{message.text}</span>
            {message.undo && (
              <button type="button" disabled={busy} onClick={message.undo}>
                UNDO
              </button>
            )}
            <button type="button" onClick={() => setMessage(null)} aria-label="Close">
              &times;
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
