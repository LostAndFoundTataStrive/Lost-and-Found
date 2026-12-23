
import { useState } from "react";
import { Link } from "react-router-dom";
import "./OrganizationRegister.css";

const OrganizationRegister = () => {
    const [form, setForm] = useState({
        organizationName: "",
        organizationType: "",
        email: "",
        phone: "",
        address: "",
        adminName: "",
        adminEmail: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (form.password.length < 8) {
            alert("Password must contain at least 8 characters.");
            return;
        }

        if (form.password !== form.confirmPassword) {
            alert("Passwords do not match.");
            return;
        }

        alert("Organization registration form validated successfully!");
    };

    return (
        <div className="org-register-container">
            <form className="org-register-form" onSubmit={handleSubmit}>

                <h1>FindBack</h1>
                <h3>Register Your Organization</h3>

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

                <label>Contact Number</label>
                <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="Enter contact number"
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

                <h4>Administrator Account Details</h4>

                <label>Administrator Name</label>
                <input
                    name="adminName"
                    value={form.adminName}
                    onChange={handleChange}
                    placeholder="Enter administrator name"
                    required
                />

                <label>Administrator Email</label>
                <input
                    type="email"
                    name="adminEmail"
                    value={form.adminEmail}
                    onChange={handleChange}
                    placeholder="Enter administrator email"
                    required
                />

                <label>Password</label>
                <input
                    type="password"
                    name="password"
                    value={form.password}
                    onChange={handleChange}
                    required
                />

                <label>Confirm Password</label>
                <input
                    type="password"
                    name="confirmPassword"
                    value={form.confirmPassword}
                    onChange={handleChange}
                    required
                />

                <button type="submit">Register Organization</button>

                <p>
                    Already registered? <Link to="/login">Login here</Link>
                </p>

            </form>
        </div>
    );
};

export default OrganizationRegister;
