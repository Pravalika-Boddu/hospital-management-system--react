import React, { useState } from 'react';
import './Patients.css';

function Patients() {
  const patientData = [
    {
      id: 1,
      name: 'Rahul Sharma',
      age: 45,
      gender: 'Male',
      phone: '+91-9876543210',
      email: 'rahul.sharma@email.com',
      bloodGroup: 'O+',
      disease: 'Hypertension',
      severity: 'Moderate',
      admissionDate: '2026-02-15',
      doctorAssigned: 'Dr. Mehta',
      prescription: [
        { medicineName: 'Amlodipine', dosage: '5mg', frequency: 'Once daily', duration: '30 days' },
        { medicineName: 'Metoprolol', dosage: '50mg', frequency: 'Twice daily', duration: '30 days' },
        { medicineName: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', duration: '30 days' },
      ],
      treatmentPlan: 'Monitor blood pressure regularly. Follow low-sodium diet. Exercise 30 mins daily.',
      status: 'Under Treatment',
    },
    {
      id: 2,
      name: 'Anita Desai',
      age: 32,
      gender: 'Female',
      phone: '+91-9876543211',
      email: 'anita.desai@email.com',
      bloodGroup: 'A+',
      disease: 'Migraine',
      severity: 'Mild',
      admissionDate: '2026-02-20',
      doctorAssigned: 'Dr. Rao',
      prescription: [
        { medicineName: 'Aspirin', dosage: '500mg', frequency: 'As needed', duration: 'PRN' },
        { medicineName: 'Propranolol', dosage: '40mg', frequency: 'Twice daily', duration: '60 days' },
      ],
      treatmentPlan: 'Stress management. Avoid triggers. Sleep 8 hours daily. Hydration is key.',
      status: 'Under Treatment',
    },
    {
      id: 3,
      name: 'Vikram Patel',
      age: 52,
      gender: 'Male',
      phone: '+91-9876543212',
      email: 'vikram.patel@email.com',
      bloodGroup: 'B+',
      disease: 'Type 2 Diabetes',
      severity: 'Moderate',
      admissionDate: '2026-01-10',
      doctorAssigned: 'Dr. Mehta',
      prescription: [
        { medicineName: 'Metformin', dosage: '500mg', frequency: 'Three times daily', duration: 'Ongoing' },
        { medicineName: 'Glipizide', dosage: '5mg', frequency: 'Twice daily', duration: 'Ongoing' },
        { medicineName: 'Atorvastatin', dosage: '10mg', frequency: 'Once daily at night', duration: 'Ongoing' },
      ],
      treatmentPlan: 'Regular blood sugar monitoring. Low glycemic diet. Walk 45 mins daily. Quarterly check-ups.',
      status: 'Stable',
    },
    {
      id: 4,
      name: 'Priya Singh',
      age: 28,
      gender: 'Female',
      phone: '+91-9876543213',
      email: 'priya.singh@email.com',
      bloodGroup: 'O-',
      disease: 'Asthma',
      severity: 'Mild',
      admissionDate: '2026-02-25',
      doctorAssigned: 'Dr. Sharma',
      prescription: [
        { medicineName: 'Salbutamol Inhaler', dosage: '100mcg', frequency: 'As needed', duration: 'PRN' },
        { medicineName: 'Fluticasone Inhaler', dosage: '250mcg', frequency: 'Twice daily', duration: '90 days' },
      ],
      treatmentPlan: 'Avoid allergens. Use inhalers as prescribed. Monitor peak flow. Annual review with doctor.',
      status: 'Stable',
    },
  ];

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedPatient, setSelectedPatient] = useState(null);

  const filteredPatients = patientData.filter(patient =>
    patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    patient.disease.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="patients-container">
      <h2 className="patients-title">Patient Records</h2>

      {/* Search Bar */}
      <div className="search-section">
        <input
          type="text"
          placeholder="Search by patient name or disease..."
          value={searchTerm}
          onChange={e => {
            setSearchTerm(e.target.value);
            setSelectedPatient(null);
          }}
          className="search-input"
        />
      </div>

      {/* Patient List or Detail View */}
      {selectedPatient ? (
        /* Detail View */
        <div className="patient-detail">
          <button className="back-btn" onClick={() => setSelectedPatient(null)}>← Back</button>
          <div className="detail-card">
            {/* Patient Header */}
            <div className="patient-header">
              <div className="patient-name-section">
                <h2>{selectedPatient.name}</h2>
                <span className={`status-badge ${selectedPatient.status.toLowerCase().replace(' ', '-')}`}>
                  {selectedPatient.status}
                </span>
              </div>
              <div className="disease-badge" style={{
                backgroundColor: selectedPatient.severity === 'Moderate' ? '#ff9800' : selectedPatient.severity === 'Severe' ? '#f44336' : '#4caf50'
              }}>
                {selectedPatient.disease}
              </div>
            </div>

            {/* Personal Information */}
            <div className="info-section">
              <h3>Personal Information</h3>
              <div className="info-grid">
                <div className="info-item">
                  <label>Age & Gender:</label>
                  <p>{selectedPatient.age} years, {selectedPatient.gender}</p>
                </div>
                <div className="info-item">
                  <label>Blood Group:</label>
                  <p className="blood-group">{selectedPatient.bloodGroup}</p>
                </div>
                <div className="info-item">
                  <label>Phone:</label>
                  <p>{selectedPatient.phone}</p>
                </div>
                <div className="info-item">
                  <label>Email:</label>
                  <p>{selectedPatient.email}</p>
                </div>
                <div className="info-item">
                  <label>Admission Date:</label>
                  <p>{new Date(selectedPatient.admissionDate).toLocaleDateString()}</p>
                </div>
                <div className="info-item">
                  <label>Assigned Doctor:</label>
                  <p>{selectedPatient.doctorAssigned}</p>
                </div>
              </div>
            </div>

            {/* Medical Condition */}
            <div className="medical-section">
              <h3>Medical Condition</h3>
              <div className="condition-card">
                <div className="condition-row">
                  <span className="label">Disease/Condition:</span>
                  <span className="value">{selectedPatient.disease}</span>
                </div>
                <div className="condition-row">
                  <span className="label">Severity:</span>
                  <span className={`severity-badge ${selectedPatient.severity.toLowerCase()}`}>
                    {selectedPatient.severity}
                  </span>
                </div>
                <div className="treatment-plan">
                  <p className="label">Treatment Plan:</p>
                  <p>{selectedPatient.treatmentPlan}</p>
                </div>
              </div>
            </div>

            {/* Prescription Details */}
            <div className="prescription-section">
              <h3>Current Prescriptions</h3>
              <div className="prescription-grid">
                {selectedPatient.prescription.map((med, idx) => (
                  <div key={idx} className="prescription-card">
                    <div className="med-name">{med.medicineName}</div>
                    <div className="med-detail">
                      <span className="med-label">Dosage:</span> {med.dosage}
                    </div>
                    <div className="med-detail">
                      <span className="med-label">Frequency:</span> {med.frequency}
                    </div>
                    <div className="med-detail">
                      <span className="med-label">Duration:</span> {med.duration}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* List View */
        <div className="patients-list">
          {filteredPatients.length > 0 ? (
            filteredPatients.map(patient => (
              <div
                key={patient.id}
                className="patient-card"
                onClick={() => setSelectedPatient(patient)}
              >
                <div className="card-header">
                  <h3>{patient.name}</h3>
                  <span className={`patient-status ${patient.status.toLowerCase().replace(' ', '-')}`}>
                    {patient.status}
                  </span>
                </div>
                <div className="card-body">
                  <div className="disease-info">
                    <strong>Condition:</strong> {patient.disease}
                  </div>
                  <div className="patient-meta">
                    <span>{patient.age} years</span>
                    <span>|</span>
                    <span>{patient.bloodGroup}</span>
                    <span>|</span>
                    <span>Dr. {patient.doctorAssigned.split(' ')[1]}</span>
                  </div>
                  <div className="meds-count">
                    💊 {patient.prescription.length} medicine{patient.prescription.length > 1 ? 's' : ''}
                  </div>
                </div>
                <div className="card-footer">
                  <button className="view-btn">View Details →</button>
                </div>
              </div>
            ))
          ) : (
            <div className="no-results">
              <p>No patients found matching "{searchTerm}"</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default Patients;

