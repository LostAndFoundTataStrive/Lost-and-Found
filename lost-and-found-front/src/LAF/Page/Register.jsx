
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Register.css";

const Register = () => {
    const [form, setForm] = useState({
        fullName: "",
        email: "",
        organization: "",
        role: "STUDENT",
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

        alert("Registration form validated successfully!");
    };

    return (
        <div className="register-container">
            <form className="register-form" onSubmit={handleSubmit}>
                <h1>FindBack</h1>
                <h3>Create your account</h3>

                <label>Full Name</label>
                <input name="fullName" value={form.fullName}
                       onChange={handleChange} required />

                <label>Email Address</label>
                <input type="email" name="email" value={form.email}
                       onChange={handleChange} required />

                <label>Organization</label>
                <input name="organization" value={form.organization}
                       onChange={handleChange}
                       placeholder="Enter your organization name" required />

                <label>Register As</label>
                <select name="role" value={form.role} onChange={handleChange}>
                    <option value="STUDENT">Student</option>
                    <option value="FACULTY">Faculty</option>
                </select>

                <label>Password</label>
                <input type="password" name="password" value={form.password}
                       onChange={handleChange} required />

                <label>Confirm Password</label>
                <input type="password" name="confirmPassword"
                       value={form.confirmPassword}
                       onChange={handleChange} required />

                <button type="submit">Register</button>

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
