import { useEffect, useState } from "react";
import api from "../api/axios";

function Appointment() {
    const [appointments, setAppointments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const res = await api.get("/appointments/my");
            setAppointments(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch appointments");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <h3>My Appointments</h3>

            {loading && <p>Loading appointments...</p>}
            {error && <p className="text-danger">{error}</p>}

            {!loading && !error && appointments.length === 0 && (
                <p>No appointments found.</p>
            )}

            {!loading && appointments.length > 0 && (
                <div className="card" style={{ marginTop: "20px" }}>
                    <table className="table table-striped">
                        <thead className="table-dark">
                            <tr>
                                <th>Date</th>
                                <th>Time Slot</th>
                                <th>Status</th>
                                <th>Prescription</th>
                                <th>Report</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((appt) => (
                                <tr key={appt.id}>
                                    <td>{appt.appointmentDate}</td>
                                    <td>{appt.timeSlot}</td>
                                    <td className="text-capitalize">{appt.status.replace("_", " ")}</td>
                                    <td>
                                        {appt.prescription ? (
                                            <a href={`/prescriptions/${appt.prescription.id}`} target="_blank" rel="noreferrer">
                                                View
                                            </a>
                                        ) : (
                                            "Not available"
                                        )}
                                    </td>
                                    <td>
                                        {appt.report ? (
                                            <a href={`/reports/${appt.report.id}`} target="_blank" rel="noreferrer">
                                                View
                                            </a>
                                        ) : (
                                            "Not available"
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}

export default Appointment;