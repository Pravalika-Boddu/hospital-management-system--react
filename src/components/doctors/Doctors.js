import React, { useState } from 'react';
import './Doctors.css';

function Doctors() {
  const doctorData = [
    {
      id: 1,
      name: 'Dr. Mehta',
      specialty: 'Cardiologist',
      experience: '15 years',
      qualification: 'MD, DM Cardiology',
      phone: '+91-9876543210',
      shifts: [
        { day: 'Monday-Wednesday', time: '9:00 AM - 1:00 PM', patients: ['Rahul Sharma', 'Priya Singh'] },
        { day: 'Tuesday-Thursday', time: '2:00 PM - 6:00 PM', patients: ['Ajay Kumar'] },
      ],
      totalPatients: 3,
    },
    {
      id: 2,
      name: 'Dr. Rao',
      specialty: 'Neurologist',
      experience: '12 years',
      qualification: 'MD, DM Neurology',
      phone: '+91-9876543211',
      shifts: [
        { day: 'Monday-Friday', time: '10:00 AM - 2:00 PM', patients: ['Anita Desai', 'Vikram Patel'] },
        { day: 'Saturday', time: '11:00 AM - 1:00 PM', patients: ['Neha Gupta'] },
      ],
      totalPatients: 3,
    },
    {
      id: 3,
      name: 'Dr. Sharma',
      specialty: 'Dermatologist',
      experience: '10 years',
      qualification: 'MD Dermatology',
      phone: '+91-9876543212',
      shifts: [
        { day: 'Monday-Wednesday-Friday', time: '1:00 PM - 5:00 PM', patients: ['Rohit Joshi'] },
        { day: 'Thursday-Saturday', time: '9:00 AM - 1:00 PM', patients: ['Divya Singh', 'Arun Verma'] },
      ],
      totalPatients: 3,
    },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedDoctor, setSelectedDoctor] = useState(null);

  const filteredDoctors = doctorData.filter(doc =>
    doc.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doc.specialty.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="doctors-container">
      <h2 className="doctors-title">Doctor Directory</h2>

      {/* Search Bar */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search by doctor name or specialty..."
          value={searchTerm}
          onChange={e => {
            setSearchTerm(e.target.value);
            setSelectedDoctor(null);
          }}
          className="search-input"
        />
      </div>

      {/* Doctor List or Detail View */}
      {selectedDoctor ? (
        /* Detail View */
        <div className="doctor-detail">
          <button className="back-btn" onClick={() => setSelectedDoctor(null)}>←  Back</button>
          <div className="detail-card">
            <div className="detail-header">
              <h2>{selectedDoctor.name}</h2>
              <span className="specialty-badge">{selectedDoctor.specialty}</span>
            </div>

            <div className="detail-info">
              <div className="info-grid">
                <div className="info-item">
                  <label>Experience:</label>
                  <p>{selectedDoctor.experience}</p>
                </div>
                <div className="info-item">
                  <label>Qualification:</label>
                  <p>{selectedDoctor.qualification}</p>
                </div>
                <div className="info-item">
                  <label>Contact:</label>
                  <p>{selectedDoctor.phone}</p>
                </div>
                <div className="info-item">
                  <label>Total Patients:</label>
                  <p className="patient-count">{selectedDoctor.totalPatients}</p>
                </div>
              </div>
            </div>

            <div className="shifts-section">
              <h3>Shift Schedule & Patient Allocation</h3>
              {selectedDoctor.shifts.map((shift, idx) => (
                <div key={idx} className="shift-card">
                  <div className="shift-header">
                    <span className="shift-day">{shift.day}</span>
                    <span className="shift-time">🕐 {shift.time}</span>
                  </div>
                  <div className="patients-list">
                    <label>Patients Assigned:</label>
                    <div className="patient-tags">
                      {shift.patients.map((patient, pidx) => (
                        <span key={pidx} className="patient-tag">{patient}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="doctors-list">
          {filteredDoctors.length > 0 ? (
            filteredDoctors.map(doctor => (
              <div
                key={doctor.id}
                className="doctor-card"
                onClick={() => setSelectedDoctor(doctor)}
              >
                <div className="card-header">
                  <h3>{doctor.name}</h3>
                  <span className="specialty-tag">{doctor.specialty}</span>
                </div>
                <div className="card-body">
                  <p><strong>Experience:</strong> {doctor.experience}</p>
                  <p><strong>Qualification:</strong> {doctor.qualification}</p>
                  <p><strong>Patients Today:</strong> {doctor.totalPatients}</p>
                </div>
                <div className="card-footer">
                  <button className="view-btn">View Full Details →</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No doctors found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Doctors;

