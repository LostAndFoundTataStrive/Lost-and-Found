import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Register.css";

const Register = () => {
    const navigate = useNavigate();

    const [organizations, setOrganizations] = useState([]);
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const [form, setForm] = useState({
        fullName: "",
        email: "",
        organizationId: "",
        role: "STUDENT",
        password: "",
        confirmPassword: ""
    });

    // Load organizations from backend
    useEffect(() => {
        fetch("http://localhost:8080/organization/fetch")
            .then((res) => res.json())
            .then((data) => {
                const orgList = Array.isArray(data) ? data : [];
                setOrganizations(orgList);
                if (orgList.length === 1) {
                    setForm((prev) => ({
                        ...prev,
                        organizationId: String(orgList[0].organizationid)
                    }));
                }
            })
            .catch((err) => {
                console.error("Error loading organizations:", err);
            });
    }, []);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (form.password.length < 8) {
            setError("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        if (!form.organizationId) {
            setError("Please select a valid organization from the list.");
            return;
        }

        setLoading(true);

        const payload = {
            userFullName: form.fullName.trim(),
            userEmail: form.email.trim(),
            userpPassword: form.password,
            userRole: form.role || "STUDENT",
            userMembershipId: "",
            organization: {
                organizationid: Number(form.organizationId)
            }
        };

        try {
            const res = await fetch("http://localhost:8080/user/insert", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to register (${res.status}): ${msg}`);
                setLoading(false);
                return;
            }

            alert("Registration successful! You can now log in.");
            navigate("/login");
        } catch (err) {
            console.error("Registration error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="register-container">
            <form className="register-form" onSubmit={handleSubmit}>
                <img id="img" src="LAF logo.png" alt="LAF Logo" />
                <h3>Create your account</h3>

                {error && (
                    <p style={{ color: "#dc2626", fontSize: "14px", marginBottom: "10px" }}>
                        {error}
                    </p>
                )}

                <label>Full Name</label>
                <input
                    name="fullName"
                    value={form.fullName}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                />

                <label>Email Address</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email"
                    required
                />

                <label>Organization</label>
                <select
                    name="organizationId"
                    value={form.organizationId}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select your organization</option>
                    {organizations.map((org) => (
                        <option key={org.organizationid} value={org.organizationid}>
                            {org.organizationname}
                        </option>
                    ))}
                </select>

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Min 8 characters"
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm password"
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Registering..." : "Register"}
                </button>

                <p>
                    Already have an account? <Link to="/login">Login</Link>
                </p>

                <p>
                    Register your organization?{" "}
                    <Link to="/organization-register">Click here</Link>
                </p>
            </form>
        </div>
    );
};

export default Register;