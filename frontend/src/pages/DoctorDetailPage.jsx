import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'

function DoctorDetailPage() {
  const { id } = useParams()
  const [doctor, setDoctor] = useState(null)

  useEffect(() => {
    axios
      .get(`http://127.0.0.1:8000/api/doctors/${id}/`)
      .then((response) => setDoctor(response.data))
      .catch((error) => console.error(error))
  }, [id])

  if (!doctor) {
    return <div className="page">Завантаження...</div>
  }

  return (
    <div className="page">
      <div className="container">
        <Link to="/doctors">← Назад до лікарів</Link>

        <div className="card detail-card">
          <p className="muted">{doctor.specialization_name}</p>

          <h1 className="page-title">{doctor.full_name}</h1>

          <p>
            <strong>Кабінет:</strong> {doctor.office_number}
          </p>

          <p>
            <strong>Досвід:</strong> {doctor.experience_years} років
          </p>

          <p>
            <strong>Опис:</strong>{' '}
            {doctor.description || 'Опис лікаря поки не додано.'}
          </p>

          <div style={{ marginTop: '26px' }}>
            <Link to={`/appointment/${doctor.id}`}>
              <button>Перейти до запису</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DoctorDetailPage