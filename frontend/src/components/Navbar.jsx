import { Link, useNavigate } from 'react-router-dom'

function Navbar() {
  const navigate = useNavigate()

  const username = localStorage.getItem('username')
  const access = localStorage.getItem('access')
  const role = localStorage.getItem('role')

  const logout = () => {
    localStorage.clear()
    navigate('/login')
  }

  return (
    <nav
      style={{
        background: '#FFFFFF',
        margin: '20px 48px 0',
        padding: '16px 22px',
        borderRadius: '22px',
        boxShadow: '0 8px 24px rgba(47, 65, 86, 0.08)',
        display: 'flex',
        alignItems: 'center',
        gap: '22px',
      }}
    >
      <Link to="/" style={{ fontSize: '20px', color: '#2F4156' }}>
        MedBooking
      </Link>

      {role !== 'doctor' && <Link to="/doctors">Лікарі</Link>}
      {role === 'patient' && <Link to="/my-appointments">Мої записи</Link>}
      {role === 'doctor' && <Link to="/doctor-dashboard">Кабінет лікаря</Link>}

      <div style={{ marginLeft: 'auto', display: 'flex', gap: '14px', alignItems: 'center' }}>
        {!access && <Link to="/login">Вхід</Link>}
        {!access && <Link to="/register">Реєстрація</Link>}

        {access && (
          <>
            <span style={{ color: '#567C8D' }}>
              {username} · {role === 'doctor' ? 'лікар' : 'пацієнт'}
            </span>
            <button className="secondary-btn" onClick={logout}>
              Вийти
            </button>
          </>
        )}
      </div>
    </nav>
  )
}

export default Navbar