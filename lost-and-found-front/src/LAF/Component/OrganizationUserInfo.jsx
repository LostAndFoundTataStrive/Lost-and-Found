import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./OrganizationUserInfo.css";

function getStoredOrg() {
    const savedOrg = localStorage.getItem("loggedInOrganization");
    const savedProfile = localStorage.getItem("laf_user_profile");
    if (!savedOrg && !savedProfile) return null;

    const raw = JSON.parse(savedOrg || savedProfile);
    return {
        ...raw,
        organizationid: raw.organizationid ?? raw.organizationId ?? ""
    };
}

const USER_STATUS_OPTIONS = ["PENDING", "VERIFIED", "SUSPENDED"];

function OrganizationUserInfo() {
    const navigate = useNavigate();

    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [updatingUserId, setUpdatingUserId] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadUsers = async () => {
        const org = getStoredOrg();
        if (!org || !org.organizationid) {
            navigate("/login");
            return;
        }

        const orgId = Number(org.organizationid);

        try {
            setLoading(true);
            const [usersRes, lostRes, foundRes] = await Promise.all([
                fetch("http://localhost:8080/user/fetch"),
                fetch("http://localhost:8080/lost/fetch"),
                fetch("http://localhost:8080/foundReports/fetch")
            ]);

            const usersData = usersRes.ok ? await usersRes.json() : [];
            const lostData = lostRes.ok ? await lostRes.json() : [];
            const foundData = foundRes.ok ? await foundRes.json() : [];

            const orgLost = Array.isArray(lostData) ? lostData : [];
            const orgFound = Array.isArray(foundData) ? foundData : [];

            const formattedUsers = (Array.isArray(usersData) ? usersData : [])
                .filter((u) => Number(u.organization?.organizationid) === orgId)
                .map((u) => {
                    const uid = Number(u.userId);
                    const lostCount = orgLost.filter((l) => Number(l.user?.userId) === uid).length;
                    const foundCount = orgFound.filter((f) => Number(f.user?.userId) === uid).length;

                    return {
                        userId: u.userId,
                        userName: u.userFullName || "-",
                        details: u.userEmail || u.userMembershipId || "-",
                        lostItems: lostCount,
                        foundItems: foundCount,
                        status: u.userVerificationStatus || "VERIFIED",
                        raw: u
                    };
                });

            setUsers(formattedUsers);
        } catch (err) {
            console.error("Error fetching users:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadUsers();
        window.addEventListener("laf_data_updated", loadUsers);
        return () => window.removeEventListener("laf_data_updated", loadUsers);
    }, [navigate]);

    const handleUserStatusChange = async (user, newStatus) => {
        setMessage("");
        setError("");
        setUpdatingUserId(user.userId);

        const updatedPayload = {
            ...user.raw,
            userVerificationStatus: newStatus
        };

        try {
            const res = await fetch(`http://localhost:8080/user/update/${user.userId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(updatedPayload)
            });

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || `Failed to update user status (${res.status})`);
            }

            setUsers((prev) =>
                prev.map((u) =>
                    u.userId === user.userId
                        ? { ...u, status: newStatus, raw: updatedPayload }
                        : u
                )
            );
            setMessage(`Updated ${user.userName} (ID: ${user.userId}) status to ${newStatus}.`);
            window.dispatchEvent(new Event("laf_data_updated"));
        } catch (err) {
            console.error("User status update error:", err);
            setError(err.message || "Could not update user status.");
        } finally {
            setUpdatingUserId(null);
        }
    };

    const filteredUsers = users.filter(
        (user) =>
            String(user.userName).toLowerCase().includes(search.toLowerCase()) ||
            String(user.userId).includes(search) ||
            String(user.details).toLowerCase().includes(search.toLowerCase())
    );

    const logout = () => {
        localStorage.removeItem("loggedInOrganization");
        localStorage.removeItem("laf_user_profile");
        navigate("/login");
    };

    return (
        <div className="page">
            <nav className="navbar">
                <div className="logo">
                    <h3>Lost and Found</h3>
                    <p>Management System</p>
                </div>

                <div className="nav-links">
                    <Link to="/organization">Home</Link>
                    <Link to="/organization-users">Users</Link>
                    <Link to="/organization-view">Reports & Claims</Link>
                    <Link to="/organization-profile">Profile</Link>
                    <button type="button" onClick={logout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="page-heading">
                <h1>Total Users</h1>
                <p>View registered users and update verification status</p>
            </div>

            <div className="count-section">
                <h3>Total Registered Users</h3>
                <h1>{users.length}</h1>
            </div>

            <div className="user-section">
                {message && <p style={{ color: "green", marginBottom: "10px" }}>{message}</p>}
                {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

                <div className="user-heading">
                    <h2>User Information</h2>

                    <input
                        type="text"
                        placeholder="Search users..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <table>
                    <thead>
                        <tr>
                            <th>User ID</th>
                            <th>User Name</th>
                            <th>Details</th>
                            <th>Total Lost Items</th>
                            <th>Total Found Items</th>
                            <th>Status</th>
                        </tr>
                    </thead>

                    <tbody>
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="no-users">
                                    Loading users...
                                </td>
                            </tr>
                        ) : filteredUsers.length > 0 ? (
                            filteredUsers.map((user) => (
                                <tr key={user.userId}>
                                    <td>{user.userId}</td>
                                    <td>{user.userName}</td>
                                    <td>{user.details}</td>
                                    <td>{user.lostItems}</td>
                                    <td>{user.foundItems}</td>
                                    <td>
                                        <select
                                            value={user.status}
                                            disabled={updatingUserId === user.userId}
                                            onChange={(e) =>
                                                handleUserStatusChange(user, e.target.value)
                                            }
                                            className="status"
                                        >
                                            {USER_STATUS_OPTIONS.map((opt) => (
                                                <option key={opt} value={opt}>
                                                    {opt}
                                                </option>
                                            ))}
                                        </select>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-users">
                                    No users found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default OrganizationUserInfo;