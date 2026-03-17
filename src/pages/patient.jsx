import { Link, Outlet, useNavigate } from "react-router-dom";

function Patient() {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };
    return (
        <>
            <div>
                <nav className="navbar navbar-expand-lg bg-body-tertiary">
                    <div className="container-fluid">
                        <a className="navbar-brand" href="#">Clinic Queue</a>
                        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarText" aria-controls="navbarText" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        <div className="collapse navbar-collapse" id="navbarText">
                            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                                <li className="nav-item">
                                    <Link class="nav-link" to="/patient/dashboard">Dashboard</Link>
                                </li>
                                <li className="nav-item">
                                    <Link class="nav-link" to="/patient/bookappointment">Book Appointment</Link>
                                </li>
                                <li className="nav-item">
                                    <Link class="nav-link" to="/patient/appointments">My Appointment</Link>
                                </li>
                                <li className="nav-item">
                                    <Link class="nav-link" to="/patient/prescriptions">My Prescription</Link>
                                </li>
                                <li className="nav-item">
                                    <Link class="nav-link" to="/patient/reports">My Report</Link>
                                </li>
                            </ul>
                            <button className="btn btn-outline-dark" onClick={handleLogout}>
                                Logout
                            </button>
                        </div>
                    </div>
                </nav>
            </div>
            <Outlet/>
        </>
    )
}

export default Patient;