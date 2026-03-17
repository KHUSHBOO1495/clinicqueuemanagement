import { Link } from "react-router-dom";

function Dashboard() {
    return (
        <>
            <div className="card" style={{ margin: " 50px 100px" }}>
                <div className="card-body row">
                    <Link to="/patient/bookappointment" class="btn btn-light col-2 m-3">Book Appointment</Link>
                    <Link to="/patient/appointments" class="btn btn-light col-2 m-3">My Appointment</Link>
                    <Link to="/patient/reposrts" class="btn btn-light col-2 m-3">My Report</Link>
                    <Link to="/patient/prescriptions" class="btn btn-light col-2 m-3">My Prescription</Link>
                </div>
            </div>
        </>
    )
}

export default Dashboard;
