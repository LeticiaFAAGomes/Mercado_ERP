import { Routes, Route } from 'react-router-dom'
import Login from './pages/login/Login'

function App(): React.JSX.Element {
  return (
    <>
      <Routes>
        <Route path="/" element={<Login />} />
      </Routes>
    </>
  )
}

export default App
