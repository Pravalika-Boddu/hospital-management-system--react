import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div className="navbar">
      <h1>🏥 Hospital Management</h1>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/doctors">Doctors</Link>
        <Link to="/patients">Patients</Link>
        <Link to="/appointments">Appointments</Link>
        
      </div>
    </div>
  );
}

export default Navbar;
