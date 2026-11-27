import { useEffect } from 'react'
import { Link, Navigate, NavLink, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import ItemTile from '../components/ItemTile.jsx'
import Ticker from '../components/Ticker.jsx'
import { FEATURED, SECTIONS, findSection, neighborSection, platformSlug, sectionPath } from '../data/sections.js'
import { featuredItems, itemsInSection } from '../data/items.js'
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

export default function Store() {
  const { section: slug } = useParams()
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const section = findSection(slug)

  useEffect(() => {
    const onKey = (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      if (event.altKey || event.ctrlKey || event.metaKey) return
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
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <nav className="store-tabs">
          {SECTIONS.map((s) => (
            <NavLink key={s.slug} to={sectionPath(s)} className="store-tab">
              {s.number} {s.name.toUpperCase()}
            </NavLink>
          ))}
        </nav>
      </header>

      {section === FEATURED ? <FeaturedShelf /> : <SectionShelf section={section} platform={params.get('platform')} />}

      <Ticker text={tickerText.repeat(2)} />
    </div>
  )
}
