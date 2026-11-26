import ItemArt from './ItemArt.jsx'
import Price from './Price.jsx'

export default function ItemTile({ item }) {
  return (
    <article className="tile">
      <div className="tile-art">
        <ItemArt item={item} />
      </div>
      <h3 className="tile-name glow-white">{item.title}</h3>
      <p className="tile-note glow-white">{item.note}</p>
      <p className="tile-only glow-yellow">ONLY</p>
      <Price cents={item.price} className="tile-price glow-yellow" />
    </article>
  )
}
