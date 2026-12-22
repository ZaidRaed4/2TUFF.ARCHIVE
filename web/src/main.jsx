import { StrictMode, Suspense, lazy } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/archivo-black'
import '@fontsource/archivo-narrow/500.css'
import '@fontsource/archivo-narrow/700.css'
import '@fontsource/vt323'
import App from './App.jsx'
import { refreshStock } from './data/stock.js'
import './index.css'

const Admin = lazy(() => import('./admin/Admin.jsx'))
const isAdmin = /^\/admin(\/|$)/.test(window.location.pathname)

await refreshStock()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {isAdmin ? (
      <Suspense>
        <Admin />
      </Suspense>
    ) : (
      <BrowserRouter>
        <App />
      </BrowserRouter>
    )}
  </StrictMode>,
)

document.addEventListener('visibilitychange', () => {
  if (document.visibilityState === 'visible') refreshStock()
})
