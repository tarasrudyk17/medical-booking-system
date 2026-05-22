import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'

function DoctorsPage() {
  const [specializations, setSpecializations] = useState([])
  const [selectedSpecialization, setSelectedSpecialization] = useState('')
  const [doctors, setDoctors] = useState([])

  useEffect(() => {
    axios
      .get('http://127.0.0.1:8000/api/specializations/')
      .then((response) => setSpecializations(response.data))
      .catch((error) => console.error(error))
  }, [])

  useEffect(() => {
    let url = 'http://127.0.0.1:8000/api/doctors/'

    if (selectedSpecialization) {
      url += `?specialization=${selectedSpecialization}`
    }

    axios
      .get(url)
      .then((response) => setDoctors(response.data))
      .catch((error) => console.error(error))
  }, [selectedSpecialization])

  return (
    <div className="page">
      <div className="container">
        <p className="page-subtitle">Каталог лікарів</p>
        <h1 className="page-title">Оберіть спеціаліста</h1>

        <select
          value={selectedSpecialization}
          onChange={(e) => setSelectedSpecialization(e.target.value)}
        >
          <option value="">Усі спеціалізації</option>

          {specializations.map((specialization) => (
            <option key={specialization.id} value={specialization.id}>
              {specialization.name}
            </option>
          ))}
        </select>

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div className="card doctor-card" key={doctor.id}>
              <div>
                <p className="muted">{doctor.specialization_name}</p>
                <h2>{doctor.full_name}</h2>

                <p>
                  <strong>Кабінет:</strong> {doctor.office_number}
                </p>

                <p>
                  <strong>Досвід:</strong> {doctor.experience_years} років
                </p>
              </div>

              <Link to={`/doctors/${doctor.id}`}>
                <button>Записатися</button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default DoctorsPage