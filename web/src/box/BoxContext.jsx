import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { findItem } from '../data/items.js'
import { SHOP } from '../data/shop.js'
import BoxSheet from './BoxSheet.jsx'

const KEY = '2tuff-box'
const BoxContext = createContext(null)

function canBuy(item) {
  return item && !item.soldOn && !item.onHold
}

function loadIds() {
  try {
    const ids = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(ids) ? ids.filter((id) => canBuy(findItem(id))) : []
  } catch {
    return []
  }
}

export function BoxProvider({ children }) {
  const [ids, setIds] = useState(loadIds)
  const [open, setOpen] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', get: 'delivery', city: SHOP.cities[0], pay: 'cash' })

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids))
  }, [ids])

  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === KEY) setIds(loadIds())
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
  }, [])

  const add = useCallback((item) => {
    if (canBuy(item)) setIds((list) => (list.includes(item.id) ? list : [...list, item.id]))
  }, [])
  const remove = useCallback((id) => setIds((list) => list.filter((entry) => entry !== id)), [])
  const empty = useCallback(() => setIds([]), [])

  const value = useMemo(() => {
    const items = ids.map(findItem).filter(canBuy)
    return {
      items,
      count: items.length,
      has: (id) => ids.includes(id),
      add,
      remove,
      empty,
      open,
      setOpen,
      form,
      setForm,
    }
  }, [ids, open, form, add, remove, empty])

  return (
    <BoxContext.Provider value={value}>
      {children}
      {open && <BoxSheet />}
    </BoxContext.Provider>
  )
}

export function useBox() {
  return useContext(BoxContext)
}
