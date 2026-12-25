import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./OrganizationRegister.css";

const OrganizationRegister = () => {
    const navigate = useNavigate();

    const [form, setForm] = useState({
        organizationName: "",
        organizationType: "",
        email: "",
        address: "",
        password: "",
        confirmPassword: ""
    });

    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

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

        setLoading(true);

        const payload = {
            organizationname: form.organizationName.trim(),
            organizationtype: form.organizationType,
            organizationemail: form.email.trim(),
            organizationaddress: form.address.trim(),
            organizationpassword: form.password,
            organizationstatus: "ACTIVE",
            organizationcreatedat: new Date().toISOString().split("T")[0]
        };

        try {
            const res = await fetch("http://localhost:8080/organization/insert", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to register organization (${res.status}): ${msg}`);
                setLoading(false);
                return;
            }

            const savedOrg = await res.json();
            alert(
                `Organization registered successfully!${
                    savedOrg?.organizationid ? ` Organization ID: ${savedOrg.organizationid}` : ""
                }`
            );

            setForm({
                organizationName: "",
                organizationType: "",
                email: "",
                address: "",
                password: "",
                confirmPassword: ""
            });

            navigate("/login");
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="org-register-container">
            <form className="org-register-form" onSubmit={handleSubmit}>
                <img id="img" src="LAF logo.png" alt="LAF Logo" />
                <h3>Register Your Organization</h3>

                {error && (
                    <p style={{ color: "#dc2626", fontSize: "14px", marginBottom: "10px" }}>
                        {error}
                    </p>
                )}

                <h4>Organization Details</h4>

                <label>Organization Name</label>
                <input
                    name="organizationName"
                    value={form.organizationName}
                    onChange={handleChange}
                    placeholder="Enter organization name"
                    required
                />

                <label>Organization Type</label>
                <select
                    name="organizationType"
                    value={form.organizationType}
                    onChange={handleChange}
                    required
                >
                    <option value="">Select organization type</option>
                    <option value="SCHOOL">School</option>
                    <option value="COLLEGE">College</option>
                    <option value="UNIVERSITY">University</option>
                    <option value="TRAINING_CENTER">Training Center</option>
                    <option value="OFFICE">Office</option>
                    <option value="OTHER">Other</option>
                </select>

                <label>Official Email</label>
                <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Organization email"
                    required
                />

                <label>Organization Address</label>
                <textarea
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    placeholder="Enter organization address"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Enter password (min 8 characters)"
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
                    {loading ? "Registering..." : "Register Organization"}
                </button>

                <p>
                    Already registered? <Link to="/login">Login here</Link>
                </p>
            </form>
        </div>
    );
};

export default OrganizationRegister;