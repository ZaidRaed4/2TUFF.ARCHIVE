import { useEffect, useMemo, useState } from 'react'

const TURN_MS = 600

function useNarrow() {
  const query = '(max-width: 800px)'
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const media = window.matchMedia(query)
    const onChange = () => setNarrow(media.matches)
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])
  return narrow
}

function spreadsFor(count, narrow, coverless) {
  if (narrow) return Array.from({ length: count }, (_, i) => [i, null])
  const list = coverless ? [] : [[null, 0]]
  for (let i = coverless ? 0 : 1; i < count; i += 2) list.push([i, i + 1 < count ? i + 1 : null])
  return list
}

function Page({ src, title, number }) {
  if (src == null) return <div className="manual-page is-empty" />
  return (
    <div className="manual-page">
      <img src={src} alt={`${title} page ${number}`} draggable="false" />
    </div>
  )
}

export default function ManualReader({ title, pages, coverless = false, fold = 'side', onClose }) {
  const topFold = fold === 'top'
  const narrow = useNarrow() && !topFold
  const spreads = useMemo(() => spreadsFor(pages.length, narrow, coverless), [pages.length, narrow, coverless])
  const [at, setAt] = useState(0)
  const [turning, setTurning] = useState(null)
  const [ratio, setRatio] = useState(topFold ? 2 : 0.5)
  const index = Math.min(at, spreads.length - 1)
  const src = (i) => (i == null ? null : pages[i])

  useEffect(() => {
    const probe = new Image()
    probe.onload = () => setRatio(probe.naturalWidth / probe.naturalHeight)
    probe.src = pages[0]
  }, [pages])

  useEffect(() => {
    const next = spreads[index + 1]
    next?.forEach((i) => {
      if (i != null) new Image().src = pages[i]
    })
  }, [index, spreads, pages])

  const turn = (step) => {
    if (turning) return
    const target = index + step
    if (target < 0 || target >= spreads.length) return
    if (narrow) {
      setAt(target)
      return
    }
    setTurning({ step, from: spreads[index], to: spreads[target], swung: false })
    setTimeout(() => setTurning((t) => t && { ...t, swung: true }), 30)
    setTimeout(() => {
      setAt(target)
      setTurning(null)
    }, TURN_MS)
  }

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      else if (event.key === 'ArrowRight' || (topFold && event.key === 'ArrowDown')) turn(1)
      else if (event.key === 'ArrowLeft' || (topFold && event.key === 'ArrowUp')) turn(-1)
      else return
      event.preventDefault()
      event.stopPropagation()
    }
    document.addEventListener('keydown', onKey, true)
    return () => document.removeEventListener('keydown', onKey, true)
  })

  const [left, right] = spreads[index]
  let shownLeft = left
  let shownRight = right
  let leaf = null
  if (turning) {
    const [toLeft, toRight] = turning.to
    if (turning.step > 0) {
      shownRight = toRight
      leaf = { side: 'forward', front: turning.from[1], back: toLeft }
    } else {
      shownLeft = toLeft
      leaf = { side: 'backward', front: turning.from[0], back: toRight }
    }
  }

  const swing = topFold
    ? `rotateX(${leaf?.side === 'forward' ? 180 : -180}deg)`
    : `rotateY(${leaf?.side === 'forward' ? -180 : 180}deg)`

  return (
    <div className={`manual${topFold ? ' is-top-fold' : ''}`} style={{ '--page-ratio': ratio }} role="dialog" aria-label={`${title} manual`}>
      <button type="button" className="manual-close glow-yellow" onClick={onClose}>
        &times; CLOSE
      </button>

      <div className={`manual-book${narrow ? ' is-single' : ''}`}>
        <div className="manual-slot is-left">
          <Page src={src(shownLeft)} title={title} number={shownLeft + 1} />
        </div>
        {!narrow && (
          <div className="manual-slot is-right">
            <Page src={src(shownRight)} title={title} number={shownRight + 1} />
          </div>
        )}
        {leaf && (
          <div
            className={`manual-leaf is-${leaf.side}`}
            style={{ transform: turning.swung ? swing : 'none' }}
          >
            <div className="manual-face">
              <Page src={src(leaf.front)} title={title} number={leaf.front + 1} />
            </div>
            <div className="manual-face is-back">
              <Page src={src(leaf.back)} title={title} number={leaf.back + 1} />
            </div>
          </div>
        )}
        <button type="button" className="manual-hit is-left" onClick={() => turn(-1)} aria-label="Previous page" />
        <button type="button" className="manual-hit is-right" onClick={() => turn(1)} aria-label="Next page" />
      </div>

      <div className="manual-controls glow-yellow">
        <button type="button" onClick={() => turn(-1)} disabled={index === 0} aria-label="Previous page">
          &lsaquo;
        </button>
        <span className="manual-dots">
          {spreads.map((spread, i) => (
            <button
              type="button"
              key={i}
              className={i === index ? 'is-on' : ''}
              onClick={() => !turning && setAt(i)}
              aria-label={`Page ${spread.filter((p) => p != null).map((p) => p + 1).join('–')}`}
              aria-current={i === index}
            />
          ))}
        </span>
        <button type="button" onClick={() => turn(1)} disabled={index >= spreads.length - 1} aria-label="Next page">
          &rsaquo;
        </button>
      </div>
    </div>
  )
}
