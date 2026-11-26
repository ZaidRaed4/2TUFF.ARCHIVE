import { Link } from 'react-router-dom'
import ItemTile from '../components/ItemTile.jsx'
import { archivedItems } from '../data/items.js'
import './store.css'

export default function Archive() {
  const items = archivedItems()

  return (
    <div className="page">
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
        <h1 className="archive-title glow-white">99 &bull; ARCHIVE &bull; PREVIOUSLY AIRED</h1>
      </header>

      {items.length ? (
        <section className="store-grid archive-grid">
          {items.map((item) => (
            <ItemTile key={item.id} item={item} />
          ))}
        </section>
      ) : (
        <div className="empty">
          <p className="empty-title glow-yellow">NOTHING HAS AIRED YET</p>
          <p className="empty-sub glow-white">Sold items will show up here.</p>
        </div>
      )}
    </div>
  )
}
