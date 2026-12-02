import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './layouts/Layout'
import NeObstaja from './pages/NeObstaja'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<p className="vsebnik stran">Domača stran je v pripravi.</p>} />
          <Route path="*" element={<NeObstaja />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
