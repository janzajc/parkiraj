import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import Domov from './pages/Domov'
import Parkirisca from './pages/Parkirisca'
import Podrobnosti from './pages/Podrobnosti'
import ObrazecParkirisca from './pages/ObrazecParkirisca'
import Prijava from './pages/Prijava'
import Registracija from './pages/Registracija'
import NeObstaja from './pages/NeObstaja'

function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Domov />} />
          <Route path="parkirisca" element={<Parkirisca />} />
          <Route path="parkirisca/novo" element={<ObrazecParkirisca key="novo" />} />
          <Route path="parkirisca/:id" element={<Podrobnosti />} />
          <Route path="parkirisca/:id/uredi" element={<ObrazecParkirisca key="uredi" />} />
          <Route path="prijava" element={<Prijava />} />
          <Route path="registracija" element={<Registracija />} />
          <Route path="*" element={<NeObstaja />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
