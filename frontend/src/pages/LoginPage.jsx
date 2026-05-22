import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')

  const navigate = useNavigate()

  const handleLogin = async (e) => {
    e.preventDefault()

    try {
      const tokenResponse = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password,
      })

      const accessToken = tokenResponse.data.access
      localStorage.setItem('access', accessToken)
      localStorage.setItem('refresh', tokenResponse.data.refresh)

      const meResponse = await axios.get('http://127.0.0.1:8000/api/me/', {
        headers: { Authorization: `Bearer ${accessToken}` },
      })

      localStorage.setItem('user_id', meResponse.data.id)
      localStorage.setItem('doctor_id', meResponse.data.doctor_id)
      localStorage.setItem('username', meResponse.data.username)
      localStorage.setItem('role', meResponse.data.role)

      if (meResponse.data.role === 'doctor') {
        navigate('/doctor-dashboard')
      } else {
        navigate('/doctors')
      }
    } catch {
      setMessage('Невірний логін або пароль')
    }
  }

  return (
    <div className="page">
      <div className="card auth-card">
        <p className="auth-subtitle">Авторизація</p>
        <h1 className="auth-title">Вхід у систему</h1>

        <form onSubmit={handleLogin}>
          <div className="form-group">
            <label>Логін</label>
            <input
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Пароль</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit">Увійти</button>
        </form>

        <p className="auth-footer">
          Немає акаунта? <Link to="/register">Зареєструватися</Link>
        </p>

        {message && <p className="muted">{message}</p>}
      </div>
    </div>
  )
}

export default LoginPage