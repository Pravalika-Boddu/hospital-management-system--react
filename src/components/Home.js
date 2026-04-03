function Home() {
  return (
    <div className="home">
      <h2>Welcome to Hospital Management System</h2>
      <p>
        Manage doctors, patients, and appointments easily in one place.
      </p>

      <div className="cards">
        <div className="card">
          <h3>👨‍⚕️ Doctors</h3>
          <p>View and manage doctor details</p>
        </div>

        <div className="card">
          <h3>🧑‍🤝‍🧑 Patients</h3>
          <p>Track patient information</p>
        </div>

        <div className="card">
          <h3>📅 Appointments</h3>
          <p>Schedule and view appointments</p>
        </div>
      </div>
    </div>
  );
}

export default Home;
