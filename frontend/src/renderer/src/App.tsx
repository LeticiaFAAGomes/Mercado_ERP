import { Routes, Route } from 'react-router-dom'
import Login from './pages/login/Login'
import Dashboard from './pages/dashboard/Dashboard'
import Vendas from './pages/vendas/Vendas'
import Pdv from './pages/pdv/PdvPage'
import Estoque from './pages/estoque/Estoque'
import Clientes from './pages/clientes/Clientes'
import Fornecedores from './pages/fornecedores/Fornecedores'
import Financas from './pages/financas/Financas'
import Historico from './pages/historico/Historico'

function App(): React.JSX.Element {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/vendas" element={<Vendas />} />
        <Route path="/pdv" element={<Pdv />} />
        <Route path="/estoque" element={<Estoque />} />
        <Route path="/clientes" element={<Clientes />} />
        <Route path="/fornecedores" element={<Fornecedores />} />
        <Route path="/financas" element={<Financas />} />
        <Route path="/historico" element={<Historico />} />
      </Routes>
    </>
  )
}

export default App
