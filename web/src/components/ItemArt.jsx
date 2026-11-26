export default function ItemArt({ item }) {
  if (item.kind === 'case') {
    return (
      <div className="art-case" style={{ '--art': item.color }}>
        <span className="art-case-label">{item.label}</span>
      </div>
    )
  }

  if (item.kind === 'card') {
    return <div className="art-card" style={{ '--art': item.color }} />
  }

  return <div className="art-device" />
}
