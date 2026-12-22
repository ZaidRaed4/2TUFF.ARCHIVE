import { DurableObject } from 'cloudflare:workers'
import { signedIn } from './access.js'
import { cleanChange } from './change.js'
import { ITEMS } from '../src/data/items.js'

const PRIVATE = {
  'cache-control': 'no-store',
  'content-security-policy': "frame-ancestors 'none'",
  'referrer-policy': 'same-origin',
  'x-content-type-options': 'nosniff',
  'x-robots-tag': 'noindex',
}

const json = (body, status = 200) => Response.json(body, { status, headers: PRIVATE })

// Holds what the private page changed. Only values that differ from items.js are kept.
export class Stock extends DurableObject {
  async read() {
    return (await this.ctx.storage.get('changes')) ?? {}
  }

  async change(id, fields) {
    const changes = await this.read()
    const file = ITEMS.find((item) => item.id === id)
    const kept = Object.entries({ ...changes[id], ...fields }).filter(([key, value]) => value !== (file[key] ?? null))
    if (kept.length) changes[id] = Object.fromEntries(kept)
    else delete changes[id]
    await this.ctx.storage.put('changes', changes)
    return changes
  }
}

const stock = (env) => env.STOCK.get(env.STOCK.idFromName('shop'))

async function admin(request, env, url) {
  if (!(await signedIn(request, env))) {
    return new Response('This page is locked.', { status: 403, headers: PRIVATE })
  }

  const id = url.pathname.match(/^\/admin\/api\/items\/([a-z0-9-]+)$/)?.[1]
  if (!id) {
    if (url.pathname.startsWith('/admin/api')) return json({ error: 'Not found' }, 404)
    const page = await env.ASSETS.fetch(new URL('/', url))
    return new Response(page.body, { headers: { ...PRIVATE, 'content-type': 'text/html; charset=utf-8' } })
  }

  if (request.method !== 'POST') return json({ error: 'Not allowed' }, 405)
  // Other websites must not be able to use your sign-in to make changes.
  if (request.headers.get('origin') !== url.origin || !request.headers.get('content-type')?.startsWith('application/json')) {
    return json({ error: 'Not allowed' }, 403)
  }
  if (!ITEMS.some((item) => item.id === id)) return json({ error: 'No such item' }, 404)

  const text = await request.text()
  let fields
  try {
    if (text.length > 2000) throw new Error('Too long')
    fields = cleanChange(JSON.parse(text))
  } catch (error) {
    return json({ error: error instanceof SyntaxError ? 'Not readable' : error.message }, 400)
  }
  return json(await stock(env).change(id, fields))
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/stock' && request.method === 'GET') return json(await stock(env).read())
    if (url.pathname === '/admin' || url.pathname.startsWith('/admin/')) return admin(request, env, url)
    if (url.pathname.startsWith('/api/')) return json({ error: 'Not found' }, 404)
    return env.ASSETS.fetch(request)
  },
}
