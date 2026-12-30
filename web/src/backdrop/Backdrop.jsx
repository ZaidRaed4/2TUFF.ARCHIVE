import { useEffect, useRef, useState } from 'react'
import { itemPicture, visibleGameIds } from '../data/items.js'
import { coverColor } from './coverColor.js'
import { placeTowers, startBackdrop } from './engine.js'
import './backdrop.css'

const LOOKS = { PS1: 'disc', PS2: 'towers', PS3: 'waves', PSP: 'waves', 'PS Vita': 'waves' }

function scanOf(item) {
  return item.contents?.find((piece) => piece.kind === 'cd' && piece.back)?.back
}

function lookOf(item) {
  const look = LOOKS[item.platform]
  return look === 'disc' && !scanOf(item) ? undefined : look
}

export default function Backdrop({ item }) {
  const hostRef = useRef(null)
  const engine = useRef(null)
  const [ready, setReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const cover = itemPicture(item)
  const [covers, setCovers] = useState(() => [{ key: 0, src: cover }])
  const look = lookOf(item)

  useEffect(() => {
    const canvas = document.createElement('canvas')
    const lost = () => setFailed(true)
    hostRef.current.append(canvas)
    setFailed(false)
    canvas.addEventListener('webglcontextlost', lost)
    try {
      engine.current = startBackdrop(canvas, {
        towers: placeTowers(visibleGameIds()),
        still: window.matchMedia('(prefers-reduced-motion: reduce)').matches,
        onFirstFrame: () => setReady(true),
      })
    } catch (error) {
      console.warn('backdrop:', error)
      engine.current = null
    }
    if (!engine.current) setFailed(true)
    return () => {
      canvas.removeEventListener('webglcontextlost', lost)
      engine.current?.stop()
      engine.current = null
      canvas.remove()
    }
  }, [])

  useEffect(() => {
    setCovers((shown) => {
      const top = shown[shown.length - 1]
      return top.src === cover ? shown : [top, { key: top.key + 1, src: cover }]
    })
    if (!look) return undefined
    let current = true
    coverColor(cover).then((tint) => {
      if (current) engine.current?.show(look, { tint, scanSrc: look === 'disc' ? scanOf(item) : null })
    })
    return () => {
      current = false
    }
  }, [item.id])

  return (
    <div className="backdrop" aria-hidden="true">
      {covers.map((shown) => (
        <div key={shown.key} className="backdrop-cover" style={{ backgroundImage: `url(${shown.src})` }} />
      ))}
      <div ref={hostRef} className={`backdrop-live${ready && look && !failed ? ' is-on' : ''}`} />
    </div>
  )
}
