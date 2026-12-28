import { Suspense, lazy, useState } from 'react'
import ItemArt from '../components/ItemArt.jsx'

// The 3D code is most of the site's size, so it only loads when an item is opened.
// The flat cover shows until the model is ready, and stays if the 3D code can't load.
const ItemViewer = lazy(() => import('./ItemViewer.jsx').catch(() => ({ default: () => null })))

const SCREENS_PER_ZOOM = 2 * Math.tan((35 * Math.PI) / 360)

export default function LazyViewer({ item, template, zoom = 2.27, ...viewer }) {
  const [ready, setReady] = useState(false)
  const height = template.heightMm / ((template.viewMm ?? template.heightMm) * zoom * SCREENS_PER_ZOOM)

  return (
    <div className="viewer-lazy">
      {!ready && (
        <div className="viewer-wait" style={{ '--wait-height': `${height * 100}%` }}>
          <ItemArt item={item} />
        </div>
      )}
      <Suspense fallback={null}>
        <ItemViewer scans={item.scans} template={template} zoom={zoom} onReady={() => setReady(true)} {...viewer} />
      </Suspense>
    </div>
  )
}
