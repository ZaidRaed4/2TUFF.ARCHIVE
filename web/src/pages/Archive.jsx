import SiteHeader from '../components/SiteHeader.jsx'

export default function Archive() {
  return (
    <div className="page">
      <SiteHeader />
      <div className="empty">
        <p className="empty-title glow-yellow">NOTHING HAS AIRED YET</p>
        <p className="empty-sub glow-white">Sold items will show up here.</p>
      </div>
    </div>
  )
}
