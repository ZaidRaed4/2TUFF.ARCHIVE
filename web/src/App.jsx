import { Navigate, Route, Routes } from 'react-router-dom'
import CrtScreen from './crt/CrtScreen.jsx'
import Landing from './pages/Landing.jsx'
import Store from './pages/Store.jsx'
import Item from './pages/Item.jsx'
import Archive from './pages/Archive.jsx'
import ArchiveView from './pages/ArchiveView.jsx'
import Games from './pages/Games.jsx'
import About from './pages/About.jsx'
import Sell from './pages/Sell.jsx'
import { BoxProvider } from './box/BoxContext.jsx'
import { useStockVersion } from './data/stock.js'

export default function App() {
  useStockVersion()

  return (
    <CrtScreen>
      <BoxProvider>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/store" element={<Navigate to="/store/featured" replace />} />
          <Route path="/store/:section" element={<Store />} />
          <Route path="/store/:section/:itemId" element={<Item />} />
          <Route path="/archive" element={<Archive />} />
          <Route path="/archive/:itemId" element={<ArchiveView />} />
          <Route path="/games" element={<Games />} />
          <Route path="/about" element={<About />} />
          <Route path="/sell" element={<Sell />} />
          <Route path="*" element={<Landing />} />
        </Routes>
      </BoxProvider>
    </CrtScreen>
  )
}
