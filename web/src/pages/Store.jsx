import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ItemTile from '../components/ItemTile.jsx'
import Ticker from '../components/Ticker.jsx'
import BoxButton from '../box/BoxButton.jsx'
import { FEATURED, NEW_IN, SECTIONS, findSection, neighborSection, platformSlug, sectionPath } from '../data/sections.js'
import Price from '../components/Price.jsx'
import { featuredItems, itemPath, itemPicture, itemsInSection, newItems, searchItems } from '../data/items.js'
import './store.css'

function Grid({ items, spotlight = false }) {
  return (
    <section className={`store-grid${spotlight ? ' is-spotlight' : ''}`}>
      {items.map((item, index) => (
        <ItemTile key={item.id} item={item} spotlight={spotlight && index === 0} />
      ))}
    </section>
  )
}

function Empty({ text }) {
  return (
    <div className="empty">
      <p className="empty-title glow-yellow">NOTHING ON AIR YET</p>
      <p className="empty-sub glow-white">{text}</p>
    </div>
  )
}

function FeaturedShelf() {
  const items = featuredItems()
  if (!items.length) return <Empty text="Featured picks are coming soon." />
  return <Grid items={items} spotlight={items[0].labels.includes('featured')} />
}

function NewShelf() {
  const items = newItems()
  if (!items.length) return <Empty text="New stock is coming soon." />
  return <Grid items={items} />
}

function SectionShelf({ section, platform }) {
  const all = itemsInSection(section.slug)
  const platforms = section.byPlatform ? [...new Set(all.map((item) => item.platform).filter(Boolean))].sort() : []
  const items = platform ? all.filter((item) => item.platform && platformSlug(item.platform) === platform) : all

  return (
    <>
      {platforms.length > 0 && (
        <nav className="store-platforms">
          <Link to={sectionPath(section)} className={`store-platform${platform ? '' : ' active'}`}>
            ALL
          </Link>
          {platforms.map((name) => (
            <Link
              key={name}
              to={sectionPath(section, name)}
              className={`store-platform${platformSlug(name) === platform ? ' active' : ''}`}
            >
              {name.toUpperCase()}
            </Link>
          ))}
        </nav>
      )}
      {items.length ? <Grid items={items} /> : <Empty text={`New stock for ${section.name} is coming soon.`} />}
    </>
  )
}

function PriceGuide({ query, order }) {
  const items = searchItems(query, order)
  const filters = [query.trim() && `"${query.trim().toUpperCase()}"`, order === 'desc' ? 'PRICIEST FIRST' : 'CHEAPEST FIRST']
    .filter(Boolean)
    .join(' • ')

  return (
    <section className="guide">
      <div className="guide-head">
        <h2 className="guide-title glow-yellow">PRICE GUIDE</h2>
        <span className="guide-count">
          {items.length} ITEM{items.length === 1 ? '' : 'S'} • {filters}
        </span>
      </div>
      {items.length ? (
        items.map((item) => (
          <Link key={item.id} to={itemPath(item)} className="guide-row">
            <span className="guide-art">
              <img src={itemPicture(item)} alt="" loading="lazy" />
            </span>
            <span className="guide-text">
              <span className="guide-name glow-white">{item.title}</span>
              <span className="guide-note glow-white">{item.note}</span>
              <span className="guide-where">
                {findSection(item.section)?.name.toUpperCase()} / {item.platform?.toUpperCase()}
              </span>
            </span>
            <span className="guide-lead" />
            <Price amount={item.price} className="guide-price glow-yellow" />
          </Link>
        ))
      ) : (
        <div className="guide-empty">
          NO SIGNAL
          <small>nothing on air matches that</small>
        </div>
      )}
    </section>
  )
}

export default function Store() {
  const { section: slug } = useParams()
  const [params, setParams] = useSearchParams()
  const navigate = useNavigate()
  const section = findSection(slug)
  const order = params.get('price')
  const [query, setQuery] = useState(params.get('q') ?? '')
  const searching = Boolean(query.trim() || order)

  const update = (nextQuery, nextOrder) => {
    const next = new URLSearchParams()
    if (nextQuery.trim()) next.set('q', nextQuery)
    if (nextOrder) next.set('price', nextOrder)
    setParams(next, { replace: true })
  }

  const onType = (event) => {
    setQuery(event.target.value)
    update(event.target.value, order)
  }

  const clear = () => {
    setQuery('')
    update('', null)
  }

  useEffect(() => {
    setQuery(params.get('q') ?? '')
  }, [slug])

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target.closest?.('input, textarea, select')) return
      const current = window.location.pathname.split('/')[2]
      if (!findSection(current)) return
      const step = event.key === 'ArrowRight' ? 1 : -1
      navigate(sectionPath(neighborSection(current, step)))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  if (!section) return <Navigate to={sectionPath(SECTIONS[0])} replace />

  const tickerText = `2TUFF IS OWNED BY 2TUFF AND 2TUFF ONLY . ANY ATTEMPT TO COPY, RESELL, OR REPRODUCE 2TUFF PRODUCTS IS STRICTLY PROHIBITED . `

  return (
    <div className="page store">
      <header className="store-bar store-bar-find">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <nav className="store-tabs">
          {SECTIONS.map((s) => (
            <NavLink
              key={s.slug}
              to={sectionPath(s)}
              onClick={() => setQuery('')}
              className={({ isActive }) => `store-tab${isActive && !searching ? ' active' : ''}`}
            >
              {s.number} {s.name.toUpperCase()}
            </NavLink>
          ))}
          <Link to="/sell" className="store-tab store-tab-sell">
            SELL / TRADE
          </Link>
        </nav>
        <div className="store-find">
          <label className="store-search">
            <span>FIND</span>
            <input value={query} onChange={onType} placeholder="name, serial, platform" spellCheck="false" aria-label="Search the store" />
          </label>
          <div className="store-find-row">
            <button
              type="button"
              className={`store-platform${order ? ' active' : ''}`}
              onClick={() => update(query, order === 'asc' ? 'desc' : 'asc')}
              aria-label={order === 'desc' ? 'Priciest first' : 'Cheapest first'}
            >
              PRICE {order === 'desc' ? '▼' : '▲'}
            </button>
            {searching && (
              <button type="button" className="store-platform store-clear" onClick={clear} aria-label="Clear search">
                &times;
              </button>
            )}
            <BoxButton />
          </div>
        </div>
      </header>

      {searching ? (
        <PriceGuide query={query} order={order} />
      ) : section === FEATURED ? (
        <FeaturedShelf />
      ) : section === NEW_IN ? (
        <NewShelf />
      ) : (
        <SectionShelf section={section} platform={params.get('platform')} />
      )}

      <Ticker text={tickerText.repeat(2)} />
    </div>
  )
}
