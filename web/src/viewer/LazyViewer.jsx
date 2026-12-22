import { Suspense, lazy, useState } from 'react'
import ItemArt from '../components/ItemArt.jsx'

// The 3D code is most of the site's size, so it only loads when an item is opened.
// The flat cover shows until the model is ready, and stays if the 3D code can't load.
const ItemViewer = lazy(() => import('./ItemViewer.jsx').catch(() => ({ default: () => null })))

export default function LazyViewer({ item, ...viewer }) {
  const [ready, setReady] = useState(false)

  return (
    <div className="viewer-lazy">
      {!ready && (
        <div className="viewer-wait">
          <ItemArt item={item} />
        </div>
      )}
      <Suspense fallback={null}>
        <ItemViewer scans={item.scans} onReady={() => setReady(true)} {...viewer} />
      </Suspense>
    </div>
  )
}
