import { useEffect, useState } from "react";
import api from "../api/axios";

function Users() {
    const [users, setUsers] = useState([]);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: "",
        role: "doctor",
        phone: "",
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        try {
            const res = await api.get("/admin/users");
            setUsers(res.data);
        } catch (err) {
            console.error(err);
            setError("Failed to fetch users");
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        console.log(form.role);
        try {
            await api.post("/admin/users", {
                name: form.name,
                email: form.email,
                password: form.password,
                role: form.role,
                phone: form.phone || "",
            });

            setForm({
                name: "",
                email: "",
                password: "",
                role: "doctor",
                phone: "",
            });

            fetchUsers();
        } catch (err) {
            console.error(err);
            setError("Failed to create user");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="card" style={{ margin: "50px 100px" }}>
                <div className="card-body">
                    <h5 className="card-title">Add User</h5>
                    <h6 className="card-subtitle mb-2 text-body-secondary">Create a new user for your clinic.</h6>

                    {error && <p className="text-danger">{error}</p>}

                    <form onSubmit={handleSubmit}>
                        <div className="row mb-2">
                            <div className="col-4">
                                <label htmlFor="name" className="form-label">Name</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="name"
                                    name="name"
                                    value={form.name}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-4">
                                <label htmlFor="email" className="form-label">Email</label>
                                <input
                                    type="email"
                                    className="form-control"
                                    id="email"
                                    name="email"
                                    value={form.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="col-4">
                                <label htmlFor="password" className="form-label">Password</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="password"
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        </div>

                        <div className="row mb-2">
                            <div className="col-4">
                                <label htmlFor="role" className="form-label">Role</label>
                                <select
                                    className="form-select"
                                    id="role"
                                    name="role"
                                    value={form.role}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="doctor">Doctor</option>
                                    <option value="patient">Patient</option>
                                    <option value="receptionist">Receptionist</option>
                                </select>
                            </div>

                            <div className="col-4">
                                <label htmlFor="phone" className="form-label">Phone (optional)</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    id="phone"
                                    name="phone"
                                    value={form.phone}
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary" disabled={loading}>
                            {loading ? "Submitting..." : "Submit"}
                        </button>
                    </form>
                </div>
            </div>

            <div className="card" style={{ margin: "50px 100px" }}>
                <table className="table table-striped">
                    <thead className="table-dark">
                        <tr>
                            <th>Name</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Phone</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td>{user.name}</td>
                                <td>{user.email}</td>
                                <td className="text-capitalize">{user.role}</td>
                                <td>{user.phone || "-"}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </>
    );
}

export default Users;