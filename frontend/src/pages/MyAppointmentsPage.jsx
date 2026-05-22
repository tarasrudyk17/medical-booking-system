import { useEffect, useState } from 'react'
import axios from 'axios'

function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState([])

  const fetchAppointments = () => {
    const userId = Number(localStorage.getItem('user_id'))
    const accessToken = localStorage.getItem('access')

    axios
      .get('http://127.0.0.1:8000/api/appointments/', {
        headers: { Authorization: `Bearer ${accessToken}` },
      })
      .then((response) => {
        setAppointments(response.data.filter((item) => item.patient === userId))
      })
      .catch((error) => console.error(error))
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  const cancelAppointment = async (id) => {
    const accessToken = localStorage.getItem('access')

    await axios.patch(
      `http://127.0.0.1:8000/api/appointments/${id}/`,
      { status: 'cancelled' },
      { headers: { Authorization: `Bearer ${accessToken}` } }
    )

    fetchAppointments()
  }

  return (
    <div className="page">
      <div className="container">
        <p className="page-subtitle">Особистий кабінет</p>
        <h1 className="page-title">Мої записи</h1>

        {appointments.length === 0 && (
          <div className="card detail-card">
            <p>Записів поки немає.</p>
          </div>
        )}

        <div className="appointments-grid">
          {appointments.map((item) => (
            <div className="card doctor-card" key={item.id}>
              <div>
                <p className="muted">{item.status_display}</p>
                <h2>{item.doctor_name}</h2>

                <p>
                  <strong>Послуга:</strong> {item.service_name}
                </p>

                <p>
                  <strong>Дата:</strong> {item.date}
                </p>

                <p>
                  <strong>Час:</strong> {item.time}
                </p>
              </div>

              {item.status !== 'cancelled' && (
                <button
                  className="danger-btn"
                  onClick={() => cancelAppointment(item.id)}
                >
                  Скасувати запис
                </button>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default MyAppointmentsPage