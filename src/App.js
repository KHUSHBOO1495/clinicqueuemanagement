import { BrowserRouter, Route, Routes } from "react-router-dom";
import Clinic from "./pages/admin_clinic";
import Admin from "./pages/admin_dashboard";
import Users from "./pages/admin_users";
import Book from "./pages/book_appointment";
import Doctor from "./pages/doctor_dashboard";
import Login from "./pages/login";
import Patient from "./pages/patient";
import Appointment from "./pages/patient_appointment";
import Dashboard from "./pages/patient_dashboard";
import Receptionist from "./pages/receptionist_dashboard";


function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/admin" element={<Admin />} >
          <Route path="/admin/users" element={<Users />} />
          <Route path="/admin/clinic" element={<Clinic />} />
        </Route>
        <Route path="/patient" element={<Patient />} >
          <Route path="/patient/dashboard" element={<Dashboard />} />
          <Route path="/patient/bookappointment" element={<Book />} />
          <Route path="/patient/appointments" element={<Appointment />} />
          {/* <Route path="/patient/reports" element={<Report/>} />
        <Route path="/patient/prescriptions" element={<Prescription/>} /> */}
        </Route>
        <Route path="/doctor" element={<Doctor />} />
        <Route path="/receptionist" element={<Receptionist />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;