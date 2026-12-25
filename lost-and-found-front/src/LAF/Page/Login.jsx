import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();

    const [loginType, setLoginType] = useState("USER"); // "USER" or "ORGANIZATION"
    const [showForgot, setShowForgot] = useState(false);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleTypeSwitch = (type) => {
        setLoginType(type);
        setError("");
        setSuccess("");
    };

    const handleLogin = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email.trim() || !password) {
            setError("Please fill in all fields.");
            return;
        }

        setLoading(true);

        try {
            if (loginType === "USER") {
                const res = await fetch("http://localhost:8080/user/fetch");
                if (!res.ok) {
                    setError(`Failed to reach server (${res.status}).`);
                    setLoading(false);
                    return;
                }

                const users = await res.json();
                const userList = Array.isArray(users) ? users : [];

                const matchedUser = userList.find(
                    (u) =>
                        String(u.userEmail || "").toLowerCase() === email.trim().toLowerCase() &&
                        String(u.userpPassword || "") === password
                );

                if (!matchedUser) {
                    setError("Invalid user email or password.");
                    setLoading(false);
                    return;
                }

                const profileToSave = {
                    userId: matchedUser.userId,
                    organizationId: matchedUser.organization?.organizationid || "",
                    fullName: matchedUser.userFullName || "",
                    email: matchedUser.userEmail || "",
                    membershipId: matchedUser.userMembershipId || "",
                    userRole: matchedUser.userRole || "USER",
                    mobileNumber: "",
                    profilePicture: ""
                };

                localStorage.setItem("laf_user_profile", JSON.stringify(profileToSave));
                window.dispatchEvent(new Event("laf_data_updated"));

                alert(`Login successful! Welcome, ${profileToSave.fullName || profileToSave.email}.`);
                navigate("/user");
            } else {
                const res = await fetch("http://localhost:8080/organization/fetch");
                if (!res.ok) {
                    setError(`Failed to reach server (${res.status}).`);
                    setLoading(false);
                    return;
                }

                const orgs = await res.json();
                const orgList = Array.isArray(orgs) ? orgs : [];

                const matchedOrg = orgList.find(
                    (o) =>
                        String(o.organizationemail || "").toLowerCase() === email.trim().toLowerCase() &&
                        String(o.organizationpassword || "") === password
                );

                if (!matchedOrg) {
                    setError("Invalid organization email or password.");
                    setLoading(false);
                    return;
                }

                const profileToSave = {
                    userId: "",
                    organizationId: matchedOrg.organizationid,
                    fullName: matchedOrg.organizationname || "",
                    email: matchedOrg.organizationemail || "",
                    membershipId: "",
                    userRole: "ORGANIZATION",
                    mobileNumber: "",
                    profilePicture: ""
                };

                localStorage.setItem("laf_user_profile", JSON.stringify(profileToSave));
                window.dispatchEvent(new Event("laf_data_updated"));

                alert(
                    `Organization login successful! Welcome, ${profileToSave.fullName || profileToSave.email}.`
                );
                navigate("/organization");
            }
        } catch (err) {
            console.error("Login error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!email.trim() || !newPassword || !confirmPassword) {
            setError("Please fill in all fields.");
            return;
        }

        if (newPassword.length < 8) {
            setError("New password must contain at least 8 characters.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setLoading(true);

        try {
            if (loginType === "USER") {
                const res = await fetch("http://localhost:8080/user/fetch");
                if (!res.ok) {
                    setError(`Failed to reach server (${res.status}).`);
                    setLoading(false);
                    return;
                }

                const users = await res.json();
                const matchedUser = (Array.isArray(users) ? users : []).find(
                    (u) => String(u.userEmail || "").toLowerCase() === email.trim().toLowerCase()
                );

                if (!matchedUser) {
                    setError("No user account found with that email.");
                    setLoading(false);
                    return;
                }

                const updatedUser = {
                    ...matchedUser,
                    userpPassword: newPassword
                };

                const updateRes = await fetch(
                    `http://localhost:8080/user/update/${matchedUser.userId}`,
                    {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(updatedUser)
                    }
                );

                if (!updateRes.ok) {
                    const msg = await updateRes.text();
                    setError(`Failed to reset password (${updateRes.status}): ${msg}`);
                    setLoading(false);
                    return;
                }
            } else {
                const res = await fetch("http://localhost:8080/organization/fetch");
                if (!res.ok) {
                    setError(`Failed to reach server (${res.status}).`);
                    setLoading(false);
                    return;
                }

                const orgs = await res.json();
                const matchedOrg = (Array.isArray(orgs) ? orgs : []).find(
                    (o) =>
                        String(o.organizationemail || "").toLowerCase() === email.trim().toLowerCase()
                );

                if (!matchedOrg) {
                    setError("No organization account found with that email.");
                    setLoading(false);
                    return;
                }

                const updatedOrg = {
                    ...matchedOrg,
                    organizationpassword: newPassword
                };

                const updateRes = await fetch(
                    `http://localhost:8080/organization/update/${matchedOrg.organizationid}`,
                    {
                        method: "PUT",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify(updatedOrg)
                    }
                );

                if (!updateRes.ok) {
                    const msg = await updateRes.text();
                    setError(`Failed to reset password (${updateRes.status}): ${msg}`);
                    setLoading(false);
                    return;
                }
            }

            alert("Password updated successfully! You can now log in.");
            setSuccess("Password updated successfully! Please log in.");
            setPassword("");
            setNewPassword("");
            setConfirmPassword("");
            setShowForgot(false);
        } catch (err) {
            console.error("Reset password error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">
            <form
                className="login-form"
                onSubmit={showForgot ? handleResetPassword : handleLogin}
            >
                <img id="img" src="LAF logo.png" alt="LAF Logo" />
                <h3>
                    {showForgot
                        ? `Reset ${loginType === "USER" ? "User" : "Organization"} Password`
                        : loginType === "USER"
                            ? "Login as User"
                            : "Login as Organization"}
                </h3>

                {/* Single-row Toggle Buttons */}
                <div className="login-type-toggle">
                    <button
                        type="button"
                        className={loginType === "USER" ? "toggle-btn active" : "toggle-btn"}
                        onClick={() => handleTypeSwitch("USER")}
                    >
                        User
                    </button>
                    <button
                        type="button"
                        className={loginType === "ORGANIZATION" ? "toggle-btn active" : "toggle-btn"}
                        onClick={() => handleTypeSwitch("ORGANIZATION")}
                    >
                        Organization
                    </button>
                </div>

                {error && (
                    <p style={{ color: "#dc2626", marginTop: "0", marginBottom: "10px" }}>
                        {error}
                    </p>
                )}

                {success && (
                    <p style={{ color: "#16a34a", marginTop: "0", marginBottom: "10px" }}>
                        {success}
                    </p>
                )}

                <label>
                    {loginType === "USER" ? "User Email Address" : "Organization Email Address"}
                </label>
                <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={
                        loginType === "USER"
                            ? "Enter your email"
                            : "Enter organization email"
                    }
                    required
                />

                {!showForgot ? (
                    <>
                        <label>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter password"
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading
                                ? "Logging in..."
                                : loginType === "USER"
                                    ? "Login as User"
                                    : "Login as Organization"}
                        </button>
                    </>
                ) : (
                    <>
                        <label>New Password</label>
                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password (min 8 characters)"
                            required
                        />

                        <label>Confirm New Password</label>
                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            required
                        />

                        <button type="submit" disabled={loading}>
                            {loading ? "Updating..." : "Reset Password"}
                        </button>

                        <p>
                            <button
                                type="button"
                                className="forgot-link-btn"
                                onClick={() => {
                                    setError("");
                                    setSuccess("");
                                    setShowForgot(false);
                                }}
                            >
                                Back to Login
                            </button>
                        </p>
                    </>
                )}

                {!showForgot && (
                    <>
                        <p>
                            Don't have an account? <Link to="/register">Register</Link>
                        </p>

                        <p>
                            Register an organization?{" "}
                            <Link to="/organization-register">Register here</Link>
                        </p>

                        <p>
                            Forgot password?{" "}
                            <span
                                className="forgot-link"
                                onClick={() => {
                                    setError("");
                                    setSuccess("");
                                    setShowForgot(true);
                                }}
                            >
                                Reset here
                            </span>
                        </p>
                    </>
                )}
            </form>
        </div>
    );
};

export default Login;