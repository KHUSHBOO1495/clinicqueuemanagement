import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await api.post("/auth/login", {
                email,
                password,
            });

            console.log(response.data);

            const { token, user } = response.data;

            localStorage.setItem("token", token);
            localStorage.setItem("user", JSON.stringify(user));

            if (user.role === "admin") navigate("/admin");
            else if (user.role === "doctor") navigate("/doctor");
            else if (user.role === "receptionist") navigate("/receptionist");
            else if (user.role === "patient") navigate("/patient");

        } catch (err) {
            setError("Invalid email or password");
        }
    };

    return (
        <div style={{ display: "flex", justifyContent: "center", marginTop: "100px" }}>
            <form onSubmit={handleLogin} style={{ width: "300px" }}>
                <h2>Clinic Login</h2>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <div>
                    <label>Email</label>
                    <input
                        type="email"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                    />
                </div>

                <div style={{ marginTop: "15px" }}>
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
                    />
                </div>

                <button
                    type="submit"
                    style={{
                        marginTop: "20px",
                        width: "100%",
                        padding: "10px",
                        background: "#1976d2",
                        color: "white",
                        border: "none",
                    }}
                >
                    Login
                </button>
            </form>
        </div>
    );
}

export default Login;