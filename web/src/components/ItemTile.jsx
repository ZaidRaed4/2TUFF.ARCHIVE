import { Link } from 'react-router-dom'
import ItemArt from './ItemArt.jsx'
import GreatestHits from './GreatestHits.jsx'
import Price from './Price.jsx'
import { itemPath, itemLabel, soldLabel } from '../data/items.js'

export default function ItemTile({ item, spotlight = false }) {
  const label = !item.soldOn && !item.onHold && itemLabel(item)

  return (
    <Link to={itemPath(item)} className={`tile${item.soldOn ? ' is-sold' : ''}${item.onHold ? ' is-hold' : ''}${spotlight ? ' tile-spotlight' : ''}`}>
      <div className="tile-art">
        <ItemArt item={item} />
        {item.soldOn && <span className="tile-stamp">SOLD</span>}
      </div>
      <div className="tile-info">
        {item.onHold && <span className="tile-sticker is-hold">ON HOLD</span>}
        {label && <span className={`tile-sticker is-${label.slug}`}>{label.name.toUpperCase()}</span>}
        {item.greatestHits && <GreatestHits />}
        <h3 className="tile-name glow-white">{item.title}</h3>
        <p className="tile-note glow-white">{item.note}</p>
        <p className="tile-only glow-yellow">{item.soldOn ? `AIRED ${soldLabel(item)}${item.price ? ' • SOLD FOR' : ''}` : item.onHold ? 'ON HOLD' : 'ONLY'}</p>
        {item.price && <Price amount={item.price} className="tile-price glow-yellow" />}
      </div>
    </Link>
  )
}
