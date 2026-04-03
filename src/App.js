import React from "react";
import { Routes, Route } from "react-router-dom";
import "./App.css";

import Navbar from "./components/Navbar";
import Home from "./components/Home";
import Doctors from "./components/doctors/Doctors";
import Patients from "./components/patients/Patients";
import Appointments from "./components/Appointments/Appointments";



function App() {
  return (
    <div className="App">
      <Navbar />

      <div className="container">
        <Routes>
          
          <Route path="/" element={<Home />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/patients" element={<Patients />} />
          <Route path="/appointments" element={<Appointments />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
