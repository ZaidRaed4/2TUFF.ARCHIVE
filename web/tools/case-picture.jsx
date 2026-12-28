import { createRoot } from 'react-dom/client'
import { ITEMS } from '../src/data/items.js'
import ItemViewer from '../src/viewer/ItemViewer.jsx'
import { TEMPLATES } from '../src/viewer/templates.js'

const params = new URLSearchParams(window.location.search)
const wanted = params.get('ids')?.split(',').filter(Boolean) ?? []
const send = (path, body) => fetch(`http://127.0.0.1:${params.get('port')}/${path}`, { method: 'POST', body: new Blob([body]) })
const wait = (ms) => new Promise((done) => setTimeout(done, ms))

const getContext = HTMLCanvasElement.prototype.getContext
HTMLCanvasElement.prototype.getContext = function (type, options) {
  return getContext.call(this, type, type.startsWith('webgl') ? { ...options, preserveDrawingBuffer: true } : options)
}

const items = ITEMS.filter(({ id, model }) => TEMPLATES[model]?.kind.endsWith('case') && (!wanted.length || wanted.includes(id)))
const root = createRoot(document.getElementById('root'))

for (const item of items) {
  await new Promise((ready) => {
    root.render(<ItemViewer key={item.id} template={TEMPLATES[item.model]} scans={item.scans} zoom={1.75} spin={false} onReady={ready} />)
  })
  await wait(700)
  const canvas = document.querySelector('.viewer canvas')
  await send(item.id, await new Promise((done) => canvas.toBlob(done)))
}
await send('done', '')
