import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import Price from '../components/Price.jsx'
import { TEMPLATES } from '../viewer/templates.js'
import { itemPath, itemPicture, visibleGames } from '../data/items.js'
import './games.css'

const SYSTEMS = ['PS1', 'PS2', 'PS3', 'PSP', 'PS Vita']
const DISC_KINDS = ['cd', 'disc', 'gamecard']
const PAD_MOVES = { 12: [0, -1], 13: [0, 1], 14: [-1, 0], 15: [1, 0] }
const KEY_MOVES = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }

function caseSize(game) {
  const template = TEMPLATES[game.model]
  return template ? { w: template.widthMm, h: template.heightMm } : { w: 105, h: 135 }
}

function discOf(game) {
  return game.contents?.find((piece) => DISC_KINDS.includes(piece.kind))
}

function startGame(games) {
  const forSale = games.filter((game) => !game.soldOn)
  return (forSale.length ? forSale : games).reduce((best, game) => ((game.price ?? 0) > (best.price ?? 0) ? game : best))
}

function wrap(index, length) {
  return (index + length) % length
}

function layout({ width: W, height: H, tall }, list, picked) {
  const pad = W * 0.05
  const mainScale = ((tall ? 0.35 : 0.47) * H) / 190
  const stripScale = ((tall ? 0.125 : 0.135) * H) / 190
  const gap = tall ? 10 : 16
  const start = list.indexOf(picked)
  const spots = {}
  let x = pad

  list.forEach((_, step) => {
    const game = list[(start + step) % list.length]
    const { w, h } = caseSize(game)
    const scale = step ? stripScale : mainScale
    const left = step ? x : tall ? pad : W * 0.435
    const base = step ? H * (tall ? 0.895 : 0.885) : H * (tall ? 0.555 : 0.7)
    spots[game.id] = {
      width: w * mainScale,
      height: h * mainScale,
      transform: `translate(${left}px, ${base - h * scale}px) scale(${scale / mainScale})`,
    }
    if (step) x += w * stripScale + gap
  })
  return spots
}

function discSpot({ width: W, height: H, tall }, kind) {
  const size = (tall ? Math.min(W * 0.84, H * 0.42) : H * 0.86) * (kind === 'cd' ? 1 : 0.8)
  const x = W * (tall ? 0.86 : 0.83)
  const y = H * (tall ? 0.37 : 0.545)
  return { width: size, height: size, left: x - size / 2, top: y - size / 2 }
}

export default function Games() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const screenRef = useRef(null)
  const controls = useRef({})
  const lastPicked = useRef({})
  const touch = useRef(null)
  const [size, setSize] = useState(null)

  const games = visibleGames()
  const systems = [...new Set([...SYSTEMS, ...games.map((game) => game.platform)])].filter((name) =>
    games.some((game) => game.platform === name),
  )
  const picked = games.length ? (games.find((game) => game.id === params.get('pick')) ?? startGame(games)) : null
  const system = picked?.platform
  const list = games.filter((game) => game.platform === system)
  const disc = picked && discOf(picked)
  const [washes, setWashes] = useState(() => (picked ? [{ key: 0, src: itemPicture(picked) }] : []))

  const pick = (game) => {
    lastPicked.current[game.platform] = game.id
    setParams({ pick: game.id }, { replace: true })
  }

  const showSystem = (name) => {
    const inSystem = games.filter((game) => game.platform === name)
    pick(inSystem.find((game) => game.id === lastPicked.current[name]) ?? inSystem[0])
  }

  const open = () => navigate(itemPath(picked), { state: { from: `/games?pick=${picked.id}` } })

  const move = (across, down) => {
    if (down) showSystem(systems[wrap(systems.indexOf(system) + down, systems.length)])
    else pick(list[wrap(list.indexOf(picked) + across, list.length)])
  }

  useLayoutEffect(() => {
    controls.current = { move, open, back: () => navigate('/') }
  })

  useLayoutEffect(() => {
    const screen = screenRef.current
    if (!screen) return undefined
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = screen
      setSize({ width, height, tall: width < height * 1.05 })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(screen)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!picked) return
    lastPicked.current[picked.platform] = picked.id
    const src = itemPicture(picked)
    setWashes((shown) => {
      const top = shown[shown.length - 1]
      return top?.src === src ? shown : [top, { key: (top?.key ?? 0) + 1, src }].filter(Boolean)
    })
    const index = list.indexOf(picked)
    ;[list[wrap(index + 1, list.length)], list[wrap(index - 1, list.length)]].forEach((game) => {
      const next = discOf(game)
      if (next) new Image().src = next.src
    })
  }, [picked?.id])

  useEffect(() => {
    const onKey = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (KEY_MOVES[event.key]) {
        event.preventDefault()
        controls.current.move(...KEY_MOVES[event.key])
      } else if (event.key === 'Escape') {
        controls.current.back()
      } else if (event.key === 'Enter' && !event.target.closest?.('a, button')) {
        controls.current.open()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  useEffect(() => {
    let timer
    let held = null
    const read = () => {
      const pad = [...navigator.getGamepads()].find(Boolean)
      if (!pad) return
      const [x = 0, y = 0] = pad.axes
      const down = (button) => pad.buttons[button]?.pressed
      let now = [0, 1, 12, 13, 14, 15].find(down)
      if (now === undefined) now = x < -0.6 ? 14 : x > 0.6 ? 15 : y < -0.6 ? 12 : y > 0.6 ? 13 : undefined
      const first = held === null
      if (now === held) return
      held = now
      if (first || now === undefined) return
      if (now === 0) controls.current.open()
      else if (now === 1) controls.current.back()
      else controls.current.move(...PAD_MOVES[now])
    }
    const start = () => {
      clearInterval(timer)
      timer = setInterval(read, 50)
    }
    if (navigator.getGamepads?.().some?.(Boolean)) start()
    window.addEventListener('gamepadconnected', start)
    return () => {
      clearInterval(timer)
      window.removeEventListener('gamepadconnected', start)
    }
  }, [])

  if (!picked) return <Navigate to="/store" replace />

  const onTouchEnd = (event) => {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.x
    const dy = event.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1, 0)
  }

  const spots = size && layout(size, list, picked)
  const small = size && Math.min(size.width, size.height) < 520

  return (
    <div
      ref={screenRef}
      className={`games${size?.tall ? ' is-tall' : ''}${small ? ' is-small' : ''}`}
      onTouchStart={(event) => {
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
      }}
      onTouchEnd={onTouchEnd}
    >
      {washes.map((wash) => (
        <div key={wash.key} className="games-wash" style={{ backgroundImage: `url(${wash.src})` }} />
      ))}

      <Link to="/" className="games-logo">
        2TUFF
      </Link>
      <nav className="games-systems" aria-label="Consoles">
        {systems.map((name) => (
          <button
            key={name}
            type="button"
            className={name === system ? 'is-on' : ''}
            aria-pressed={name === system}
            onClick={() => showSystem(name)}
          >
            {name}
          </button>
        ))}
      </nav>

      {size && (
        <>
          {disc && (
            <div key={picked.id} className={`games-disc is-${disc.kind}`} style={discSpot(size, disc.kind)}>
              <img src={disc.src} alt="" />
            </div>
          )}
          {list.map((game) => (
            <button
              key={game.id}
              type="button"
              className={`games-case${game === picked ? ' is-on' : ''}`}
              style={spots[game.id]}
              aria-label={game === picked ? `Look inside ${game.title}` : game.title}
              onClick={() => (game === picked ? open() : pick(game))}
            >
              <img src={itemPicture(game)} alt="" />
            </button>
          ))}
        </>
      )}

      <div className="games-about" aria-live="polite">
        <h1>{picked.title}</h1>
        <p>
          {picked.soldOn ? (
            <b>In the archive</b>
          ) : picked.onHold ? (
            <b>On hold</b>
          ) : (
            <Price amount={picked.price} className="games-price" />
          )}
          {[picked.platform, picked.region, !picked.soldOn && picked.condition].filter(Boolean).join(', ')}
        </p>
      </div>

      <div className="games-keys">
        <button type="button" onClick={open}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="m4.4 4.4 15.2 15.2m0-15.2L4.4 19.6" />
          </svg>
          Look inside
        </button>
        <Link to="/">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="12" cy="12" r="8.6" />
          </svg>
          Back
        </Link>
        <span>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z" />
          </svg>
          Move
        </span>
      </div>
    </div>
  )
}
