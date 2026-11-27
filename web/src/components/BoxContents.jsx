import { forwardRef, useEffect, useState } from 'react'
import ManualReader from './ManualReader.jsx'

const TILTS = ['-3deg', '2.5deg', '-1.5deg', '3deg']

const BoxContents = forwardRef(function BoxContents({ item }, ref) {
  const [open, setOpen] = useState(null)
  const [reading, setReading] = useState(null)
  const includes = (item.includes ?? '')
    .split(',')
    .map((part) => part.trim().toUpperCase())
    .filter(Boolean)

  useEffect(() => {
    if (!open) return undefined
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <section className="box" ref={ref}>
      <div className="box-head">
        <h2 className="box-title">YOU GET</h2>
      </div>
      {includes.length > 0 && <p className="box-includes glow-white">{includes.join(' • ')}</p>}

      <div className="box-table">
        {item.contents.map((piece, index) => (
          <button
            type="button"
            key={piece.src}
            className="box-piece"
            style={{ '--tilt': TILTS[index % TILTS.length] }}
            onClick={() => (piece.pages?.length ? setReading(piece) : setOpen(piece))}
          >
            <img src={piece.src} alt={`${item.title} ${piece.label}`} />
            <span className="box-label">{piece.label.toUpperCase()}</span>
          </button>
        ))}
      </div>

      {reading && <ManualReader title={item.title} pages={reading.pages} onClose={() => setReading(null)} />}

      {open && (
        <div className="box-zoom" onClick={() => setOpen(null)}>
          <img src={open.src} alt={`${item.title} ${open.label}`} />
        </div>
      )}
    </section>
  )
})

export default BoxContents
