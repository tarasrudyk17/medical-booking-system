import { Link } from 'react-router-dom'

function HomePage() {
  const role = localStorage.getItem('role')

  return (
    <div className="page">
      <div className="card home-card">
        <p className="page-subtitle">Медична інформаційна система</p>

        <h1 className="page-title">
          Зручний запис на медичні послуги
        </h1>

        <p style={{ maxWidth: '620px', lineHeight: '1.7', fontSize: '18px' }}>
          Пацієнти можуть обирати спеціалізацію, переглядати лікарів та
          бронювати прийом. Лікарі мають власний кабінет для керування
          записами.
        </p>

        <div style={{ display: 'flex', gap: '14px', marginTop: '28px' }}>
          {role !== 'doctor' && (
            <Link to="/doctors">
              <button>Обрати лікаря</button>
            </Link>
          )}

          {role === 'patient' && (
            <Link to="/my-appointments">
              <button className="secondary-btn">Мої записи</button>
            </Link>
          )}

          {role === 'doctor' && (
            <Link to="/doctor-dashboard">
              <button>Кабінет лікаря</button>
            </Link>
          )}

          {!role && (
            <Link to="/login">
              <button className="secondary-btn">Увійти</button>
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default HomePage