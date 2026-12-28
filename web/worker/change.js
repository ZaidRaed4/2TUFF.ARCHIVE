import { CONDITIONS } from '../src/data/conditions.js'

const CHECKS = {
  price: (v) => typeof v === 'number' && v > 0 && v <= 9999 && Math.abs(v * 1000 - Math.round(v * 1000)) < 1e-6,
  condition: (v) => CONDITIONS.some(([name]) => name === v),
  conditionNote: (v) => v === null || (typeof v === 'string' && v.length > 0 && v.length <= 80),
  onHold: (v) => v === null || v === true,
  hidden: (v) => v === null || v === true,
  soldOn: (v) => v === null || (typeof v === 'string' && /^20\d\d-(0[1-9]|1[0-2])$/.test(v)),
}

// Empty text and false are stored as null, which means "not set".
export function cleanChange(body) {
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new Error('Not readable')
  const fields = {}
  for (const [key, raw] of Object.entries(body)) {
    if (!Object.hasOwn(CHECKS, key)) throw new Error('Unknown field')
    const value = key === 'conditionNote' && typeof raw === 'string' ? raw.replace(/\s+/g, ' ').trim() || null : raw === false ? null : raw
    if (!CHECKS[key](value)) throw new Error(`Check the ${{ conditionNote: 'note', onHold: 'hold', soldOn: 'sold month' }[key] ?? key}`)
    fields[key] = value
  }
  if (!Object.keys(fields).length) throw new Error('Nothing to change')
  return fields
}
