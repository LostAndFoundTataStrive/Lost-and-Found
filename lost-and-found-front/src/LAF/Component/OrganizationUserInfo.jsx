
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./OrganizationUserInfo.css";

function OrganizationUserInfo() {

    const [users] = useState([]);
    const [search, setSearch] = useState("");

    const filteredUsers = users.filter((user) =>
        user.userName.toLowerCase().includes(search.toLowerCase()) ||
        user.userId.toString().includes(search)
    );

    return (
        <div className="page">

            {/* Navigation Bar */}
            <nav className="navbar">

                <div className="logo">
                    <h3>Lost and Found</h3>
                    <p>Management System</p>
                </div>

                <div className="nav-links">
                    <Link to="/organization-home">Home</Link>
                    <Link to="/organization-users">Users</Link>
                    <Link to="/organization-view">Claims</Link>
                    <Link to="/organization-profile">Profile</Link>
                </div>

            </nav>

            <div className="page-heading">
                <h1>Total Users</h1>
                <p>View registered users in your organization</p>
            </div>

            <div className="count-section">
                <h3>Total Registered Users</h3>
                <h1>{users.length}</h1>
            </div>

            <div className="user-section">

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
                    {filteredUsers.length > 0 ? (
                        filteredUsers.map((user) => (
                            <tr key={user.userId}>
                                <td>{user.userId}</td>
                                <td>{user.userName}</td>
                                <td>{user.details}</td>
                                <td>{user.lostItems}</td>
                                <td>{user.foundItems}</td>
                                <td>
                                        <span className="status">
                                            {user.status}
                                        </span>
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
