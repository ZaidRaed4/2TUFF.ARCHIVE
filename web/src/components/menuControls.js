import { useEffect, useLayoutEffect, useRef, useState } from 'react'

export const PAD = { cross: 0, circle: 1, l1: 4, r1: 5, up: 12, down: 13, left: 14, right: 15 }
const PAD_BUTTONS = Object.values(PAD)

export function useMenuSize(ref) {
  const [size, setSize] = useState(null)

  useLayoutEffect(() => {
    const screen = ref.current
    const measure = () => {
      const { clientWidth: width, clientHeight: height } = screen
      setSize({ width, height, tall: width < height * 1.05, small: Math.min(width, height) < 520 })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(screen)
    return () => observer.disconnect()
  }, [ref])

  return size
}

export function menuClass(size) {
  return `archive-menu${size?.tall ? ' is-tall' : ''}${size?.small ? ' is-small' : ''}`
}

export function useMenuKeys(onKey) {
  const latest = useRef(onKey)
  useLayoutEffect(() => {
    latest.current = onKey
  })

  useEffect(() => {
    const listen = (event) => {
      if (event.altKey || event.ctrlKey || event.metaKey) return
      if (event.key === 'Enter' && event.target.closest?.('a, button')) return
      if (event.key.startsWith('Arrow')) event.preventDefault()
      latest.current(event.key)
    }
    window.addEventListener('keydown', listen)
    return () => window.removeEventListener('keydown', listen)
  }, [])
}

export function useGamepad(onButton) {
  const latest = useRef(onButton)
  useLayoutEffect(() => {
    latest.current = onButton
  })

  useEffect(() => {
    let timer
    let held = null
    const read = () => {
      const pad = [...navigator.getGamepads()].find(Boolean)
      if (!pad) return
      const [x = 0, y = 0] = pad.axes
      let now = PAD_BUTTONS.find((button) => pad.buttons[button]?.pressed)
      if (now === undefined) now = x < -0.6 ? PAD.left : x > 0.6 ? PAD.right : y < -0.6 ? PAD.up : y > 0.6 ? PAD.down : undefined
      const first = held === null
      if (now === held) return
      held = now
      if (!first && now !== undefined) latest.current(now)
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
}
