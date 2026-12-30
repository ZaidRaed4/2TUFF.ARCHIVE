import { useEffect, useRef } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import BoxContents from '../components/BoxContents.jsx'
import GreatestHits from '../components/GreatestHits.jsx'
import ItemArt from '../components/ItemArt.jsx'
import ItemTile from '../components/ItemTile.jsx'
import Price from '../components/Price.jsx'
import LazyViewer from '../viewer/LazyViewer.jsx'
import BoxButton from '../box/BoxButton.jsx'
import { useBox } from '../box/BoxContext.jsx'
import { askMessage, whatsappLink } from '../box/order.js'
import { TEMPLATES } from '../viewer/templates.js'
import { findSection, sectionPath } from '../data/sections.js'
import { findItem, hasNeighbors, itemLabel, itemPath, neighborItem, relatedItems } from '../data/items.js'
import './store.css'
import './item.css'

export default function Item() {
  const { section: slug, itemId } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const boxRef = useRef(null)
  const box = useBox()
  const section = findSection(slug)
  const item = findItem(itemId)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.target.closest?.('input, textarea, select')) return
      const current = findItem(window.location.pathname.split('/').pop())
      if (!current) return
      navigate(itemPath(neighborItem(current, event.key === 'ArrowRight' ? 1 : -1)))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  if (!section) return <Navigate to="/store" replace />
  if (!item || item.section !== section.slug) return <Navigate to={`/store/${section.slug}`} replace />
  if (item.soldOn) return <Navigate to={itemPath(item)} replace />

  const prev = neighborItem(item, -1)
  const next = neighborItem(item, 1)
  const template = item.model && TEMPLATES[item.model]
  const label = itemLabel(item)
  const inBox = box.has(item.id)
  const related = relatedItems(item)

  return (
    <div className="page item-page">
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <nav className="item-trail glow-white">
          <Link to="/store">STORE</Link>
          <span> / </span>
          <Link to={`/store/${section.slug}`}>
            {section.number} {section.name.toUpperCase()}
          </Link>
          <span> / </span>
          {section.byPlatform ? (
            <Link to={sectionPath(section, item.platform)}>{item.platform.toUpperCase()}</Link>
          ) : (
            <span>{item.platform.toUpperCase()}</span>
          )}
        </nav>
        <BoxButton className="item-box-button" />
      </header>

      <div className="item-wrap">
        <div className="item-stage">
          {template ? <LazyViewer key={item.id} item={item} template={template} zoom={{ card: 2.1, keepcase: 1.95, jewelcase: 2.1 }[template.kind] ?? 1.8} /> : <ItemArt item={item} />}
          <div className="item-burst">
            1 OF
            <br />1
          </div>
          {item.onHold && <div className="item-hold-stamp">ON HOLD</div>}
        </div>

        <div className="item-info">
          {(item.onHold || label || item.greatestHits) && (
            <div className="item-stickers">
              {item.onHold && <span className="tile-sticker is-hold">ON HOLD</span>}
              {label && <span className={`tile-sticker is-${label.slug}`}>{label.name.toUpperCase()}</span>}
              {item.greatestHits && <GreatestHits />}
            </div>
          )}
          <h1 className="item-title glow-white">{item.title}</h1>
          <p className="item-only glow-yellow">ONLY</p>
          <Price amount={item.price} className="item-price glow-yellow" />
          <p className="item-facts glow-white">
            {[item.platform, item.region, item.includes].filter(Boolean).join(' • ').toUpperCase()}
            <br />
            CONDITION: {item.condition.toUpperCase()}
            {item.conditionNote && (
              <>
                <br />
                NOTE: {item.conditionNote.toUpperCase()}
              </>
            )}
            {item.serial && (
              <>
                <br />
                {item.kind === 'card' ? 'CARD NO.' : 'SERIAL'}: {item.serial}
              </>
            )}
          </p>
          {item.onHold ? (
            <>
              <button type="button" className="item-hot" disabled>
                ON HOLD
              </button>
              <p className="item-fine glow-white">Someone is buying this one. If the deal falls through it comes back.</p>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`item-hot${inBox ? ' is-in' : ''}`}
                onClick={() => (inBox ? box.setOpen(true) : box.add(item))}
              >
                {inBox ? 'IN YOUR CART ✓' : 'ADD TO CART'}
              </button>
              {inBox && <p className="item-fine glow-white">Keep shopping, or open your cart to send the order.</p>}
            </>
          )}
          <a className="item-ask glow-white" href={whatsappLink(askMessage(item))} target="_blank" rel="noopener noreferrer">
            ASK ABOUT THIS ITEM
          </a>
        </div>
      </div>

      <nav className="item-nav glow-yellow">
        {item.contents?.length > 0 && (
          <button
            type="button"
            className="item-jump glow-yellow"
            onClick={() => boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            YOU GET &darr;
          </button>
        )}
        <div className="item-links">
          <Link to={state?.from ?? `/store/${section.slug}`}>&larr; BACK</Link>
          {hasNeighbors(item) && (
            <>
              <Link to={itemPath(prev)}>&lsaquo; PREV</Link>
              <Link to={itemPath(next)}>NEXT &rsaquo;</Link>
            </>
          )}
        </div>
      </nav>

      {item.contents?.length > 0 && <BoxContents key={item.id} item={item} ref={boxRef} />}

      {related.length > 0 && (
        <section className="related">
          <h2 className="related-title glow-yellow">YOU MIGHT ALSO LIKE</h2>
          <div className="store-grid related-grid">
            {related.map((other) => (
              <ItemTile key={other.id} item={other} />
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
