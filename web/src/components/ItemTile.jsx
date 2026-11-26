import { Link } from 'react-router-dom'
import ItemArt from './ItemArt.jsx'
import Price from './Price.jsx'
import { itemPath, soldLabel } from '../data/items.js'

export default function ItemTile({ item }) {
  return (
    <Link to={itemPath(item)} className={`tile${item.soldOn ? ' is-sold' : ''}`}>
      <div className="tile-art">
        <ItemArt item={item} />
        {item.soldOn && <span className="tile-stamp">SOLD</span>}
      </div>
      <h3 className="tile-name glow-white">{item.title}</h3>
      <p className="tile-note glow-white">{item.note}</p>
      <p className="tile-only glow-yellow">{item.soldOn ? `AIRED ${soldLabel(item)} • SOLD FOR` : 'ONLY'}</p>
      <Price amount={item.price} className="tile-price glow-yellow" />
    </Link>
  )
}
