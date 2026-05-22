import { useEffect, useState } from 'react'
import axios from 'axios'

function DoctorDashboardPage() {
  const [appointments, setAppointments] = useState([])

  const doctorId = Number(localStorage.getItem('doctor_id'))
  const accessToken = localStorage.getItem('access')

  const fetchAppointments = () => {
    axios
      .get('http://127.0.0.1:8000/api/appointments/', {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      })
      .then((response) => {
        setAppointments(response.data.filter((item) => item.doctor === doctorId))
      })
      .catch((error) => console.error(error))
  }

  useEffect(() => {
    fetchAppointments()
  }, [])

  const updateStatus = async (id, status) => {
    await axios.patch(
      `http://127.0.0.1:8000/api/appointments/${id}/`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )

    fetchAppointments()
  }

  const updateNotes = async (id, notes) => {
    await axios.patch(
      `http://127.0.0.1:8000/api/appointments/${id}/`,
      { doctor_notes: notes },
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      }
    )
  }

  return (
    <div className="page">
      <div className="container">
        <p className="page-subtitle">Робочий кабінет</p>
        <h1 className="page-title">Прийоми лікаря</h1>

        {appointments.length === 0 && (
          <div className="card detail-card">
            <p>Записів поки немає.</p>
          </div>
        )}

        <div className="appointments-grid">
          {appointments.map((item) => (
            <div className="card" key={item.id}>
              <p className="muted">{item.status_display}</p>

              <h2>{item.patient_name}</h2>

              <p>
                <strong>Послуга:</strong> {item.service_name}
              </p>

              <p>
                <strong>Дата:</strong> {item.date}
              </p>

              <p>
                <strong>Час:</strong> {item.time}
              </p>

              <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                <button onClick={() => updateStatus(item.id, 'confirmed')}>
                  Підтвердити
                </button>

                <button
                  className="secondary-btn"
                  onClick={() => updateStatus(item.id, 'completed')}
                >
                  Завершити
                </button>

                <button
                  className="danger-btn"
                  onClick={() => updateStatus(item.id, 'cancelled')}
                >
                  Скасувати
                </button>
              </div>

              <div className="form-group" style={{ marginTop: '18px' }}>
                <label>Нотатки лікаря</label>
                <textarea
                  defaultValue={item.doctor_notes}
                  onBlur={(e) => updateNotes(item.id, e.target.value)}
                  rows="4"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DoctorDashboardPage