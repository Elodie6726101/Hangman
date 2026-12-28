import { createContext, useContext, useState } from 'react'

const SESSION_KEY = 'hangman.username'
const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  // Read the saved session before the first render, so routing is correct at once.
  const [username, setUsername] = useState(() => localStorage.getItem(SESSION_KEY) ?? '')

  function login(name) {
    localStorage.setItem(SESSION_KEY, name)
    setUsername(name)
  }

  function logout() {
    localStorage.removeItem(SESSION_KEY)
    setUsername('')
  }

  return (
    <AuthContext.Provider value={{ username, isLoggedIn: username !== '', login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
