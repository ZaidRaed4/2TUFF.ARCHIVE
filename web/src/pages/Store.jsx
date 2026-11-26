import { useEffect } from 'react'
import { Link, Navigate, NavLink, useNavigate, useParams } from 'react-router-dom'
import ItemTile from '../components/ItemTile.jsx'
import Ticker from '../components/Ticker.jsx'
import { SECTIONS, findSection, neighborSection } from '../data/sections.js'
import { itemsInSection } from '../data/items.js'
import './store.css'

export default function Store() {
  const { section: slug } = useParams()
  const navigate = useNavigate()
  const section = findSection(slug)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
      const current = window.location.pathname.split('/')[2]
      if (!findSection(current)) return
      const step = event.key === 'ArrowRight' ? 1 : -1
      navigate(`/store/${neighborSection(current, step).slug}`)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  if (!section) return <Navigate to={`/store/${SECTIONS[0].slug}`} replace />

  const items = itemsInSection(section.slug)
  const tickerText = `NOW SHOWING ${section.number} ${section.name.toUpperCase()}  •  EVERY ITEM IS ONE OF ONE  •  WHEN IT'S GONE IT'S GONE  •  USE ← → TO FLIP  •  `

  return (
    <div className="page store">
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <nav className="store-tabs">
          {SECTIONS.map((s) => (
            <NavLink key={s.slug} to={`/store/${s.slug}`} className="store-tab">
              {s.number} {s.name.toUpperCase()}
            </NavLink>
          ))}
        </nav>
      </header>

      {items.length ? (
        <section className="store-grid">
          {items.map((item) => (
            <ItemTile key={item.id} item={item} />
          ))}
        </section>
      ) : (
        <div className="empty">
          <p className="empty-title glow-yellow">NOTHING ON AIR YET</p>
          <p className="empty-sub glow-white">New stock for {section.name} is coming soon.</p>
        </div>
      )}

      <Ticker text={tickerText.repeat(2)} />
    </div>
  )
}
