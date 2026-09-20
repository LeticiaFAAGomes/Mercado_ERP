import { Routes, Route } from 'react-router-dom'
import Login from './pages/login/Login'
import Dashboard from './pages/dashboard/Dashboard'
import Vendas from './pages/vendas/Vendas'
import Pdv from './pages/pdv/PdvPage'
import Estoque from './pages/estoque/Estoque'

function App(): React.JSX.Element {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vendas" element={<Vendas />} />
        <Route path="/pdv" element={<Pdv />} />
        <Route path="/estoque" element={<Estoque />} />
      </Routes>
    </>
  )
}

export default App
