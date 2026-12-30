import { useEffect, useRef } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router-dom'
import BoxContents from '../components/BoxContents.jsx'
import ItemArt from '../components/ItemArt.jsx'
import LazyViewer from '../viewer/LazyViewer.jsx'
import { TEMPLATES } from '../viewer/templates.js'
import { findItem, hasNeighbors, itemPath, neighborItem } from '../data/items.js'
import './store.css'
import './item.css'
import './archive-view.css'

export default function ArchiveView() {
  const { itemId } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  const boxRef = useRef(null)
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

  const template = item.model && TEMPLATES[item.model]
  const prev = neighborItem(item, -1)
  const next = neighborItem(item, 1)
  const hasSet = item.contents?.length > 0

  return (
    <div className={`archive-view${hasSet ? ' has-set' : ''}`}>
      <div className="archive-view-stage">
        {template ? <LazyViewer key={item.id} item={item} template={template} spin={false} /> : <ItemArt item={item} />}
      </div>
      <Link to={state?.from ?? '/archive'} className="archive-view-back glow-yellow">
        &larr; {state?.from ? 'BACK' : 'ARCHIVE'}
      </Link>
      <nav className="archive-view-nav glow-yellow">
        {hasSet && (
          <button
            type="button"
            className="item-jump glow-yellow"
            onClick={() => boxRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })}
          >
            CAME WITH &darr;
          </button>
        )}
        {hasNeighbors(item) && (
          <>
            <Link to={itemPath(prev)}>&lsaquo; PREV</Link>
            <Link to={itemPath(next)}>NEXT &rsaquo;</Link>
          </>
        )}
      </nav>
      {hasSet && <BoxContents key={item.id} item={item} title="CAME WITH" ref={boxRef} />}
    </div>
  )
}
