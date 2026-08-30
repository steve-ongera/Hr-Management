import { useState } from 'react'
import Login from './components/Login'
import Dashboard from './components/Dashboard'

export default function App() {
  const [username, setUsername] = useState(localStorage.getItem('hrms_username'))

  const handleLoginSuccess = (name) => {
    setUsername(name)
  }

  const handleLogout = () => {
    localStorage.removeItem('hrms_token')
    localStorage.removeItem('hrms_username')
    setUsername(null)
  }

  if (!username) {
    return <Login onLoginSuccess={handleLoginSuccess} />
  }

  return <Dashboard username={username} onLogout={handleLogout} />
}
