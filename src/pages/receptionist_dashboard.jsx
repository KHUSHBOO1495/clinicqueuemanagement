import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Receptionist() {
    const navigate = useNavigate();
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        fetchQueue();
    }, []);

    const fetchQueue = async () => {
        try {
            const res = await api.get("/queue?date=" + new Date().toISOString().split("T")[0]);
            console.log(res.data);
            setQueue(res.data);
        } catch (err) {
            console.error(err);
            alert("Failed to fetch queue");
        }
    };

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/");
    };

    const updateStatus = async (queueId, status) => {
        try {
            await api.patch(`/queue/${queueId}`, { status });

            setQueue((prev) =>{
                console.log(prev);
                prev.map((q) =>
                    q.id === queueId
                        ? { ...q, status: status }
                        : q
                )}
            );
        } catch (err) {
            console.error(err);
            alert("Failed to update status");
        }
    };

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light bg-light">
                <div className="container-fluid">
                    <span className="navbar-brand">Clinic Queue</span>
                    <button className="btn btn-outline-dark" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="container mt-4">
                <h3>Today's Queue</h3>
                <table className="table table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Token</th>
                            <th>Patient</th>
                            <th>Phone</th>
                            <th>Time Slot</th>
                            <th>Status</th>
                            <th>Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {queue.map((item) => (
                            <tr key={item.id}>
                                <td>{item.tokenNumber}</td>
                                <td>{item.appointment.patient.name}</td>
                                <td>{item.appointment.patient.phone || "-"}</td>
                                <td>{item.appointment.timeSlot}</td>
                                <td className="text-capitalize">{item.status.replace("_", " ")}</td>
                                <td>
                                    {item.status === "waiting" && (
                                        <>
                                            <button
                                                className="btn btn-success btn-sm me-2"
                                                onClick={() => updateStatus(item.id, "in_progress")}
                                            >
                                                In Progress
                                            </button>
                                            <button
                                                className="btn btn-warning btn-sm"
                                                onClick={() => updateStatus(item.id, "skipped")}
                                            >
                                                Skip
                                            </button>
                                        </>
                                    )}

                                    {item.status === "in_progress" && (
                                        <button
                                            className="btn btn-primary btn-sm"
                                            onClick={() => updateStatus(item.id, "done")}
                                        >
                                            Done
                                        </button>
                                    )}

                                    {item.status === "skipped" || item.status === "done" ? (
                                        <span className="text-muted">No Actions</span>
                                    ) : null}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Receptionist;