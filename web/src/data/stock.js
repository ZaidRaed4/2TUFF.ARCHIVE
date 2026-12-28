import { useSyncExternalStore } from 'react'
import { applyChanges } from './items.js'

const listeners = new Set()
let version = 0

export function showChanges(changes) {
  applyChanges(changes)
  version += 1
  listeners.forEach((listener) => listener())
}

// Gets the prices, conditions, holds, sold and hidden items set on the private page. If it fails, the store keeps what it has.
export async function refreshStock() {
  try {
    const response = await fetch('/api/stock', { signal: AbortSignal.timeout(2500) })
    if (response.ok) showChanges(await response.json())
  } catch {
    // Offline, too slow, or no Worker running.
  }
}

function subscribe(listener) {
  listeners.add(listener)
  return () => listeners.delete(listener)
}

export function useStockVersion() {
  return useSyncExternalStore(subscribe, () => version)
}
