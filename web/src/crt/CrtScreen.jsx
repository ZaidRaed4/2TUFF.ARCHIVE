import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { SECTIONS, findSection } from '../data/sections.js'
import './crt.css'

const NOISE_W = 160
const NOISE_H = 120

function paintNoise(canvas) {
  const ctx = canvas.getContext('2d')
  const image = ctx.createImageData(NOISE_W, NOISE_H)
  const data = image.data
  for (let i = 0; i < data.length; i += 4) {
    const v = (Math.random() * 255) | 0
    data[i] = v
    data[i + 1] = v
    data[i + 2] = v
    data[i + 3] = 255
  }
  ctx.putImageData(image, 0, 0)
}

const timeFormat = new Intl.DateTimeFormat(undefined, { hour: 'numeric', minute: '2-digit' })

function localTime() {
  return timeFormat.format(new Date()).toUpperCase()
}

function osdNumber(pathname, search) {
  const [, area, slug] = pathname.split('/')
  const params = new URLSearchParams(search)
  if (area === 'store' && (params.get('q') || params.get('price'))) return 'PG'
  if (area === 'store') return findSection(slug)?.number ?? SECTIONS[0].number
  if (area === 'archive') return slug ? '99' : ''
  if (area === 'about') return 'AV1'
  if (area === 'sell') return 'AV2'
  return ''
}

export default function CrtScreen({ children }) {
  const { pathname, search } = useLocation()
  const noiseRef = useRef(null)
  const staticRef = useRef(null)
  const contentRef = useRef(null)
  const [burst, setBurst] = useState(false)

  useLayoutEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0
  }, [pathname])
  const [time, setTime] = useState(localTime)
  const firstRender = useRef(true)

  useEffect(() => {
    let frame
    let timer
    const tick = () => {
      paintNoise(noiseRef.current)
      timer = setTimeout(() => {
        frame = requestAnimationFrame(tick)
      }, 60)
    }
    tick()
    return () => {
      clearTimeout(timer)
      cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const id = setInterval(() => setTime(localTime()), 5000)
    return () => clearInterval(id)
  }, [])

  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    paintNoise(staticRef.current)
    setBurst(true)
    const id = setTimeout(() => setBurst(false), 170)
    return () => clearTimeout(id)
  }, [pathname])

  return (
    <div className={`crt${pathname === '/archive' ? ' is-menu' : ''}`}>
      <div className="crt-screen">
        <div className="crt-content" ref={contentRef}>
          {children}
        </div>

        <div className="crt-layer crt-scanlines" />
        <div className="crt-layer crt-vignette" />
        <div className="crt-layer crt-roll" />
        <div className="crt-layer crt-tracking" />
        <div className="crt-layer crt-flicker" />
        <canvas ref={noiseRef} className="crt-layer crt-noise" width={NOISE_W} height={NOISE_H} />
        <canvas
          ref={staticRef}
          className={`crt-layer crt-static${burst ? ' is-on' : ''}`}
          width={NOISE_W}
          height={NOISE_H}
        />

        <div className="crt-osd crt-osd-number">{osdNumber(pathname, search)}</div>
        <div className="crt-osd crt-osd-time">{time}</div>
      </div>
    </div>
  )
}
