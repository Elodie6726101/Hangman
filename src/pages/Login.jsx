import { useState } from 'react'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { login } = useAuth()
  const [name, setName] = useState('')

  function handleSubmit(event) {
    event.preventDefault()
    if (name.trim()) login(name.trim())
  }

  return (
    <main className="panel">
      <form className="login" onSubmit={handleSubmit}>
        <label>
          Username <input value={name} onChange={(e) => setName(e.target.value)} autoFocus />
        </label>
        <button type="submit" disabled={!name.trim()}>Login</button>
      </form>
    </main>
  )
}
