import React, { useState } from 'react';
import './Appointments.css';

function Appointments() {
  // store a list of appointments
  const [appointments, setAppointments] = useState([
    { patient: 'Rahul', doctor: 'Dr. Mehta', time: '10:00 AM' },
    { patient: 'Anita', doctor: 'Dr. Rao', time: '2:00 PM' }
  ]);

  // form state
  const [form, setForm] = useState({ patient: '', doctor: '', time: '' });
  const [message, setMessage] = useState('');

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
  };

  const handleSubmit = e => {
    e.preventDefault();
    if (!form.patient) {
      setMessage('Patient name is required');
      return;
    }
    const existing = appointments.find(a => a.patient.toLowerCase() === form.patient.toLowerCase());
    if (existing) {
      setMessage(`Appointment already exists for ${existing.patient}: ${existing.doctor} at ${existing.time}`);
    } else {
      setAppointments(a => [...a, { ...form }]);
      setMessage(`Appointment booked for ${form.patient}`);
      setForm({ patient: '', doctor: '', time: '' });
    }
  };

  const lookupAppointment = () => {
    if (!form.patient) return null;
    return appointments.find(a => a.patient.toLowerCase() === form.patient.toLowerCase());
  };

  const found = lookupAppointment();

  return (
    <div className="section">
      <h2>Appointments</h2>

      {/* display existing list */}
      <div className="appointments-list">
        <h3>Current appointments</h3>
        <ol>
          {appointments.map((a, idx) => (
            <li key={idx} className="appointment-item">
              {a.patient} → {a.doctor} @ {a.time}
            </li>
          ))}
        </ol>
      </div>

      <hr />

      {/* lookup/book form */}
      <form onSubmit={handleSubmit} className="appointment-form">
        <h3>Book or check appointment</h3>
        <div>
          <label>
            Patient name:
            <input
              type="text"
              name="patient"
              value={form.patient}
              onChange={handleChange}
            />
          </label>
        </div>
        {found ? (
          <div className="found-info">
            <strong>Already booked:</strong> {found.doctor} @ {found.time}
          </div>
        ) : (
          <>
            <div>
              <label>
                Doctor name:
                <input
                  type="text"
                  name="doctor"
                  value={form.doctor}
                  onChange={handleChange}
                />
              </label>
            </div>
            <div>
              <label>
                Time:
                <input
                  type="text"
                  name="time"
                  value={form.time}
                  onChange={handleChange}
                  placeholder="e.g. 3:30 PM"
                />
              </label>
            </div>
            <button type="submit">Submit</button>
          </>
        )}
      </form>

      {message && <p className="message">{message}</p>}
    </div>
  );
}

export default Appointments;