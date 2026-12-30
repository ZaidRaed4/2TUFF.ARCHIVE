import { useEffect, useRef, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import MenuIcon from '../components/MenuIcon.jsx'
import { PAD, menuClass, useGamepad, useMenuKeys, useMenuSize } from '../components/menuControls.js'
import { TEMPLATES } from '../viewer/templates.js'
import { archivedItems, itemPath, itemPicture } from '../data/items.js'
import './store.css'
import './archive.css'

const SYSTEMS = ['PS1', 'PS2', 'PS3', 'PSP', 'PS Vita']
const DISC_KINDS = ['cd', 'disc', 'gamecard']
const PAD_MOVES = { [PAD.up]: [0, -1], [PAD.down]: [0, 1], [PAD.left]: [-1, 0], [PAD.right]: [1, 0] }
const KEY_MOVES = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }

function caseSize(game) {
  const template = TEMPLATES[game.model]
  return template ? { w: template.widthMm, h: template.heightMm } : { w: 105, h: 135 }
}

function discOf(game) {
  return game.contents?.find((piece) => DISC_KINDS.includes(piece.kind))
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

function ArchiveMenu({ sold }) {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const screenRef = useRef(null)
  const lastPicked = useRef({})
  const touch = useRef(null)
  const size = useMenuSize(screenRef)

  const systems = [...new Set([...SYSTEMS, ...sold.map((game) => game.platform)])].filter((name) =>
    sold.some((game) => game.platform === name),
  )
  const games = systems.flatMap((name) => sold.filter((game) => game.platform === name))
  const picked = games.find((game) => game.id === params.get('pick')) ?? sold[0]
  const system = picked.platform
  const list = games.filter((game) => game.platform === system)
  const disc = discOf(picked)
  const [washes, setWashes] = useState(() => [{ key: 0, src: itemPicture(picked) }])

  const pick = (game) => {
    lastPicked.current[game.platform] = game.id
    setParams({ pick: game.id }, { replace: true })
  }

  const showSystem = (name) => {
    const inSystem = games.filter((game) => game.platform === name)
    pick(inSystem.find((game) => game.id === lastPicked.current[name]) ?? inSystem[0])
  }

  const open = () => navigate(itemPath(picked))

  const move = (across, down) => {
    if (down) showSystem(systems[wrap(systems.indexOf(system) + down, systems.length)])
    else pick(games[wrap(games.indexOf(picked) + across, games.length)])
  }

  useMenuKeys((key) => {
    if (KEY_MOVES[key]) move(...KEY_MOVES[key])
    else if (key === 'Escape') navigate('/')
    else if (key === 'Enter') open()
  })

  useGamepad((button) => {
    if (PAD_MOVES[button]) move(...PAD_MOVES[button])
    else if (button === PAD.circle) navigate('/')
    else if (button === PAD.cross) open()
  })

  useEffect(() => {
    lastPicked.current[picked.platform] = picked.id
    const src = itemPicture(picked)
    setWashes((shown) => {
      const top = shown[shown.length - 1]
      return top.src === src ? shown : [top, { key: top.key + 1, src }]
    })
    const index = games.indexOf(picked)
    ;[games[wrap(index + 1, games.length)], games[wrap(index - 1, games.length)]].forEach((game) => {
      const next = discOf(game)
      if (next) new Image().src = next.src
    })
  }, [picked.id])

  const onTouchEnd = (event) => {
    if (!touch.current) return
    const dx = event.changedTouches[0].clientX - touch.current.x
    const dy = event.changedTouches[0].clientY - touch.current.y
    touch.current = null
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1, 0)
  }

  const spots = size && layout(size, list, picked)

  return (
    <div
      ref={screenRef}
      className={menuClass(size)}
      onTouchStart={(event) => {
        touch.current = { x: event.touches[0].clientX, y: event.touches[0].clientY }
      }}
      onTouchEnd={onTouchEnd}
    >
      {washes.map((wash) => (
        <div key={wash.key} className="archive-menu-wash" style={{ backgroundImage: `url(${wash.src})` }} />
      ))}

      <Link to="/" className="archive-menu-logo">
        2TUFF
      </Link>
      <nav className="archive-menu-systems" aria-label="Consoles">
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
            <div key={picked.id} className={`archive-menu-disc is-${disc.kind}`} style={discSpot(size, disc.kind)}>
              <img src={disc.src} alt="" />
            </div>
          )}
          {list.map((game) => (
            <button
              key={game.id}
              type="button"
              className={`archive-menu-case${game === picked ? ' is-on' : ''}`}
              style={spots[game.id]}
              aria-label={game === picked ? `Look inside ${game.title}` : game.title}
              onClick={() => (game === picked ? open() : pick(game))}
            >
              <img src={itemPicture(game)} alt="" />
            </button>
          ))}
        </>
      )}

      <div className="archive-menu-about" aria-live="polite">
        <h1>{picked.title}</h1>
        <p>{[picked.platform, picked.region].filter(Boolean).join(', ')}</p>
      </div>

      <div className="archive-menu-keys">
        <button type="button" onClick={open}>
          <MenuIcon name="cross" />
          Look inside
        </button>
        <Link to="/">
          <MenuIcon name="circle" />
          Back
        </Link>
        <span>
          <MenuIcon name="pad" />
          Move
        </span>
      </div>
    </div>
  )
}

export default function Archive() {
  const sold = archivedItems()
  if (sold.length) return <ArchiveMenu sold={sold} />

  return (
    <div className="page">
      <header className="store-bar">
        <Link to="/" className="site-logo glow-yellow">
          2TUFF
        </Link>
      </header>
      <div className="empty">
        <p className="empty-title glow-yellow">NOTHING HERE YET</p>
        <p className="empty-sub glow-white">Sold items will show up here.</p>
      </div>
    </div>
  )
}
