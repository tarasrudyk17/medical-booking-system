import { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import axios from 'axios'

function AppointmentPage() {
  const { doctorId } = useParams()
  const navigate = useNavigate()

  const [doctor, setDoctor] = useState(null)
  const [services, setServices] = useState([])
  const [serviceId, setServiceId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [message, setMessage] = useState('')

  useEffect(() => {
    const fetchData = async () => {
      const doctorResponse = await axios.get(
        `http://127.0.0.1:8000/api/doctors/${doctorId}/`
      )

      setDoctor(doctorResponse.data)

      const servicesResponse = await axios.get(
        `http://127.0.0.1:8000/api/services/?specialization=${doctorResponse.data.specialization}`
      )

      setServices(servicesResponse.data)
    }

    fetchData()
  }, [doctorId])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userId = localStorage.getItem('user_id')
    const accessToken = localStorage.getItem('access')

    if (!accessToken || !userId) {
      navigate('/login')
      return
    }

    try {
      await axios.post(
        'http://127.0.0.1:8000/api/appointments/',
        {
          patient: Number(userId),
          doctor: Number(doctorId),
          service: Number(serviceId),
          date,
          time,
          status: 'planned',
        },
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
        }
      )

      setMessage('Запис успішно створено')
      setServiceId('')
      setDate('')
      setTime('')
    } catch {
      setMessage('Цей час уже зайнятий. Оберіть інший.')
    }
  }

  return (
    <div className="page">
      <div className="container">
        <Link to={`/doctors/${doctorId}`}>← Назад до лікаря</Link>

        <div className="card form-card">
          <p className="muted">Бронювання прийому</p>
          <h1 className="page-title">Запис на прийом</h1>

          {doctor && (
            <p>
              Лікар: <strong>{doctor.full_name}</strong>
            </p>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Послуга</label>
              <select
                value={serviceId}
                onChange={(e) => setServiceId(e.target.value)}
                required
              >
                <option value="">Оберіть послугу</option>

                {services.map((service) => (
                  <option key={service.id} value={service.id}>
                    {service.name} — {service.price} грн
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Дата</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label>Час</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </div>

            <button type="submit">Підтвердити запис</button>
          </form>

          {message && <p className="muted">{message}</p>}
        </div>
      </div>
    </div>
  )
}

export default AppointmentPage