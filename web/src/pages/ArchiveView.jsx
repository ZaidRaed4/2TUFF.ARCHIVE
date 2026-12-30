import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import ManualReader from '../components/ManualReader.jsx'
import MenuIcon from '../components/MenuIcon.jsx'
import { PAD, menuClass, useGamepad, useMenuKeys, useMenuSize } from '../components/menuControls.js'
import LazyViewer from '../viewer/LazyViewer.jsx'
import { TEMPLATES } from '../viewer/templates.js'
import { findItem, hasNeighbors, itemPath, itemPicture, neighborItem } from '../data/items.js'
import './item.css'
import './archive.css'
import './archive-view.css'

const SCREENS_PER_ZOOM = 2 * Math.tan((35 * Math.PI) / 360)
const READER_KEYS = { [PAD.left]: 'ArrowLeft', [PAD.right]: 'ArrowRight', [PAD.circle]: 'Escape' }

function piecesOf(item, template) {
  const contents = item.contents ?? []
  if (!template) return contents.length ? contents : [{ label: 'Picture', src: itemPicture(item) }]
  const label = template.kind === 'card' ? 'Card' : 'Case'
  return [{ label, model: true }, ...contents.filter((piece) => piece.label !== label)]
}

function stageBox({ width: W, height: H, tall }) {
  return tall
    ? { left: W * 0.05, top: H * 0.105, width: W * 0.9, height: H * 0.455 }
    : { left: W * 0.43, top: H * 0.13, width: W * 0.52, height: H * 0.74 }
}

function modelSpot(size, template) {
  const box = stageBox(size)
  const { widthMm, heightMm, viewMm = heightMm } = template
  const turningRoom = widthMm > heightMm ? 0.77 : 0.87
  const shown = heightMm * turningRoom * Math.min(box.width / widthMm, box.height / heightMm)
  const x = box.left + box.width / 2
  const y = box.top + box.height / 2
  const width = 2 * Math.min(x, size.width - x)
  const height = 2 * Math.min(y, size.height - y)
  return {
    style: { left: x - width / 2, top: y - height / 2, width, height },
    zoom: heightMm / (viewMm * (shown / height) * SCREENS_PER_ZOOM),
  }
}

function Inside({ item }) {
  const navigate = useNavigate()
  const screenRef = useRef(null)
  const listRef = useRef(null)
  const size = useMenuSize(screenRef)
  const [at, setAt] = useState(0)
  const [flipped, setFlipped] = useState(false)
  const [reading, setReading] = useState(false)

  const template = item.model && TEMPLATES[item.model]
  const pieces = piecesOf(item, template)
  const piece = pieces[at]
  const verb = piece.pages ? 'Read it' : piece.back ? 'Flip it' : null
  const back = `/archive?pick=${item.id}`
  const others = hasNeighbors(item)
  const spot = size && template && modelSpot(size, template)

  const show = (index) => {
    setAt((index + pieces.length) % pieces.length)
    setFlipped(false)
  }

  const act = () => {
    if (piece.pages) setReading(true)
    else if (piece.back) setFlipped(!flipped)
  }

  const goTo = (step) => others && navigate(itemPath(neighborItem(item, step)))

  useMenuKeys((key) => {
    if (key === 'ArrowUp') show(at - 1)
    else if (key === 'ArrowDown') show(at + 1)
    else if (key === 'ArrowLeft') goTo(-1)
    else if (key === 'ArrowRight') goTo(1)
    else if (key === 'Escape') navigate(back)
    else if (key === 'Enter') act()
  })

  useGamepad((button) => {
    if (reading) {
      const key = READER_KEYS[button]
      if (key) document.dispatchEvent(new KeyboardEvent('keydown', { key }))
    } else if (button === PAD.up) show(at - 1)
    else if (button === PAD.down) show(at + 1)
    else if (button === PAD.left || button === PAD.l1) goTo(-1)
    else if (button === PAD.right || button === PAD.r1) goTo(1)
    else if (button === PAD.circle) navigate(back)
    else if (button === PAD.cross) act()
  })

  useEffect(() => {
    pieces.forEach(({ src, full, back: other }) => {
      ;[full ?? src, other].filter(Boolean).forEach((url) => {
        new Image().src = url
      })
    })
  }, [])

  useEffect(() => {
    listRef.current?.children[at]?.scrollIntoView({ block: 'nearest' })
  }, [at])

  const picture = !piece.model && (
    <span className={`inside-flip${flipped ? ' is-flipped' : ''}`}>
      <img className="inside-front" src={piece.full ?? piece.src} alt={`${item.title} ${piece.label}`} />
      {piece.back && <img className="inside-back" src={piece.back} alt={`${item.title} ${piece.label} back`} />}
    </span>
  )

  return (
    <>
      <div ref={screenRef} className={`${menuClass(size)} inside`}>
        <div className="archive-menu-wash" style={{ backgroundImage: `url(${itemPicture(item)})` }} />
        <Link to="/" className="archive-menu-logo">
          2TUFF
        </Link>

        {spot && (
          <div className={`inside-model${piece.model ? '' : ' is-away'}`} style={spot.style}>
            <LazyViewer item={item} template={template} zoom={spot.zoom} spin={false} />
          </div>
        )}
        {size &&
          picture &&
          (verb ? (
            <button
              key={at}
              type="button"
              className={`inside-piece is-${piece.kind ?? 'paper'}`}
              style={stageBox(size)}
              aria-label={`${verb}: ${piece.label}`}
              onClick={act}
            >
              {picture}
            </button>
          ) : (
            <div key={at} className="inside-piece" style={stageBox(size)}>
              {picture}
            </div>
          ))}

        <div className="inside-about">
          <h1>{item.title}</h1>
          <p>{[item.platform, item.region].filter(Boolean).join(', ')}</p>
          <div className="inside-list" ref={listRef}>
            {pieces.map((entry, index) => (
              <button
                key={entry.label}
                type="button"
                className={index === at ? 'is-on' : ''}
                aria-pressed={index === at}
                onClick={() => show(index)}
              >
                {entry.label}
                {index === at && entry.pages && <small>{entry.pages.length} pages</small>}
              </button>
            ))}
          </div>
        </div>

        <div className="archive-menu-keys">
          {verb && (
            <button type="button" onClick={act}>
              <MenuIcon name="cross" />
              {verb}
            </button>
          )}
          {piece.model && (
            <div>
              <MenuIcon name="spin" />
              Drag to spin it
            </div>
          )}
          <Link to={back}>
            <MenuIcon name="circle" />
            Back
          </Link>
          {others && (
            <div className="inside-others">
              <Link to={itemPath(neighborItem(item, -1))} aria-label="Previous game">
                L1
              </Link>
              <Link to={itemPath(neighborItem(item, 1))} aria-label="Next game">
                R1
              </Link>
              <em>Other games</em>
            </div>
          )}
        </div>
      </div>

      {reading && (
        <ManualReader
          title={item.title}
          pages={piece.pages}
          coverless={piece.coverless}
          fold={piece.fold}
          onClose={() => setReading(false)}
        />
      )}
    </>
  )
}

export default function ArchiveView() {
  const { itemId } = useParams()
  const item = findItem(itemId)

  if (!item?.soldOn) return <Navigate to="/archive" replace />
  return <Inside key={item.id} item={item} />
}
