import { useEffect } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import ItemArt from '../components/ItemArt.jsx'
import CaseViewer from '../viewer/CaseViewer.jsx'
import { CASE_TEMPLATES } from '../viewer/caseTemplates.js'
import { findItem, hasNeighbors, itemPath, neighborItem } from '../data/items.js'
import './store.css'
import './archive-view.css'

export default function ArchiveView() {
  const { itemId } = useParams()
  const navigate = useNavigate()
  const item = findItem(itemId)

  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'Escape') {
        navigate('/archive')
        return
      }
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return
      const current = findItem(window.location.pathname.split('/').pop())
      if (!current) return
      navigate(itemPath(neighborItem(current, event.key === 'ArrowRight' ? 1 : -1)))
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [navigate])

  if (!item?.soldOn) return <Navigate to="/archive" replace />

  const template = item.model && CASE_TEMPLATES[item.model]
  const prev = neighborItem(item, -1)
  const next = neighborItem(item, 1)

  return (
    <div className="archive-view">
      <div className="archive-view-stage">
        {template ? <CaseViewer key={item.id} template={template} scans={item.scans} /> : <ItemArt item={item} />}
      </div>
      <Link to="/archive" className="archive-view-back glow-yellow">
        &larr; ARCHIVE
      </Link>
      {hasNeighbors(item) && (
        <nav className="archive-view-nav glow-yellow">
          <Link to={itemPath(prev)}>&lsaquo; PREV</Link>
          <Link to={itemPath(next)}>NEXT &rsaquo;</Link>
        </nav>
      )}
    </div>
  )
}
