import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Link } from 'react-router-dom'

function RegisterPage() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    phone: '',
    birth_date: '',
    role: 'patient',
  })

  const [message, setMessage] = useState('')

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await axios.post('http://127.0.0.1:8000/api/register/', formData)
      navigate('/login')
    } catch {
      setMessage('Помилка реєстрації. Перевірте введені дані.')
    }
  }

  return (
    <div className="page">
      <div className="card auth-card large">
        <p className="auth-subtitle">Створення акаунта</p>
        <h1 className="auth-title">Реєстрація</h1>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Логін</label>
            <input name="username" value={formData.username} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input name="email" type="email" value={formData.email} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Пароль</label>
            <input name="password" type="password" value={formData.password} onChange={handleChange} required />
          </div>

          <div className="form-group">
            <label>Імʼя</label>
            <input name="first_name" value={formData.first_name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Прізвище</label>
            <input name="last_name" value={formData.last_name} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Телефон</label>
            <input name="phone" value={formData.phone} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Дата народження</label>
            <input name="birth_date" type="date" value={formData.birth_date} onChange={handleChange} />
          </div>

          <div className="form-group">
            <label>Роль</label>
            <select name="role" value={formData.role} onChange={handleChange}>
              <option value="patient">Пацієнт</option>
              <option value="doctor">Лікар</option>
            </select>
          </div>

          <button type="submit">Зареєструватися</button>
        </form>

        <p className="auth-footer">
          Уже маєте акаунт? <Link to="/login">Увійти</Link>
        </p>

        {message && <p className="muted">{message}</p>}
      </div>
    </div>
  )
}

export default RegisterPage