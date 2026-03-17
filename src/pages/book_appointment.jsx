import { useState } from "react";
import api from "../api/axios";

function Book() {
    const [date, setDate] = useState("");
    const [timeSlot, setTimeSlot] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const generateTimeSlots = () => {
        const slots = [];
        let startHour = 9;
        let endHour = 17;

        for (let h = startHour; h < endHour; h++) {
            for (let m = 0; m < 60; m += 15) {
                const start = `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
                let endMin = m + 15;
                let endH = h;
                if (endMin === 60) {
                    endMin = 0;
                    endH = h + 1;
                }
                const end = `${String(endH).padStart(2, "0")}:${String(endMin).padStart(2, "0")}`;
                slots.push(`${start}-${end}`);
            }
        }
        return slots;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!date || !timeSlot) {
            setMessage("Please select both date and time slot");
            return;
        }
        setLoading(true);
        setMessage("");

        try {
            const res = await api.post("/appointments", {
                appointmentDate: date,
                timeSlot,
            });
            setMessage("Appointment booked successfully!");
            // reset form
            setDate("");
            setTimeSlot("");
        } catch (err) {
            console.error(err);
            setMessage("Failed to book appointment. Maybe slot already taken.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="container mt-4">
            <div className="card" style={{ margin: "50px 100px" }}>
                <div className="card-body">
                    <h5 className="card-title">Book Appointment</h5>
                    <form onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label className="form-label">Select Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={date}
                                onChange={(e) => setDate(e.target.value)}
                                required
                            />
                        </div>

                        <div className="mb-3">
                            <label className="form-label">Select Time Slot</label>
                            <select
                                className="form-select"
                                value={timeSlot}
                                onChange={(e) => setTimeSlot(e.target.value)}
                                required
                            >
                                <option value="">-- Select a time slot --</option>
                                {generateTimeSlots().map((slot, index) => (
                                    <option key={index} value={slot}>
                                        {slot}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {message && <div className="mb-3 text-info">{message}</div>}

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "Booking..." : "Book Appointment"}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default Book;