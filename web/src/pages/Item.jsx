import { useEffect, useRef } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import BoxContents from '../components/BoxContents.jsx'
import GreatestHits from '../components/GreatestHits.jsx'
import ItemArt from '../components/ItemArt.jsx'
import Price from '../components/Price.jsx'
import ItemViewer from '../viewer/ItemViewer.jsx'
import { TEMPLATES } from '../viewer/templates.js'
import { findSection, sectionPath } from '../data/sections.js'
import { findItem, hasNeighbors, itemLabel, itemPath, neighborItem } from '../data/items.js'
import './store.css'
import './item.css'

export default function Item() {
  const { section: slug, itemId } = useParams()
  const navigate = useNavigate()
  const boxRef = useRef(null)
  const section = findSection(slug)
  const item = findItem(itemId)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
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
      </header>

      <div className="item-wrap">
        <div className="item-stage">
          {template ? <ItemViewer key={item.id} template={template} scans={item.scans} zoom={template.kind === 'card' ? 2.1 : 1.8} /> : <ItemArt item={item} />}
          <div className="item-burst">
            1 OF
            <br />1
          </div>
        </div>

        <div className="item-info">
          {(label || item.greatestHits) && (
            <div className="item-stickers">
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
            {item.serial && (
              <>
                <br />
                {item.kind === 'card' ? 'CARD NO.' : 'SERIAL'}: {item.serial}
              </>
            )}
          </p>
          <div className="item-hot">PURCHASE</div>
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
        <Link to={`/store/${section.slug}`}>&larr; BACK</Link>
        {hasNeighbors(item) && (
          <>
            <Link to={itemPath(prev)}>&lsaquo; PREV</Link>
            <Link to={itemPath(next)}>NEXT &rsaquo;</Link>
          </>
        )}
      </nav>

      {item.contents?.length > 0 && <BoxContents key={item.id} item={item} ref={boxRef} />}
    </div>
  )
}
