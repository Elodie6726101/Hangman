import { Navigate, Route, Routes } from 'react-router-dom'
import { useAuth } from './context/AuthContext.jsx'
import Login from './pages/Login.jsx'
import Game from './pages/Game.jsx'

export default function App() {
  const { isLoggedIn } = useAuth()

  return (
    <Routes>
      <Route path="/login" element={isLoggedIn ? <Navigate to="/game" replace /> : <Login />} />
      <Route path="/game" element={isLoggedIn ? <Game /> : <Navigate to="/login" replace />} />
      <Route path="*" element={<Navigate to={isLoggedIn ? '/game' : '/login'} replace />} />
    </Routes>
  )
}
