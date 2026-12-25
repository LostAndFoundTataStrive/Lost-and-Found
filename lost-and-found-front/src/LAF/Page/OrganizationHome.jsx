
import React from "react";
import { Link } from "react-router-dom";
import "./OrganizationHome.css";

function OrganizationHome() {

    const totalUsers = 0;
    const lostItems = 0;
    const foundItems = 0;
    const claims = [];

    return (
        <div className="main-container">

            {/* Navigation Bar */}
            <nav className="navbar">

                <div className="logo">
                    <h3>Lost and Found</h3>
                    <p>Management System</p>
                </div>

                <h2>Organization</h2>

                <div className="nav-links">
                    <Link to="/organization-home">Home</Link>
                    <Link to="/organization-users">Users</Link>
                    <Link to="/organization-view">Claims</Link>
                    <Link to="/organization-profile">Profile</Link>
                </div>

            </nav>

            <div className="dashboard">

                <div className="banner">
                    <h1>Lost and Found</h1>
                    <h3>Management System</h3>
                    <p>Report | Search | Claim</p>
                    <b>Find What Matters!</b>
                </div>

                <div className="cards">

                    <Link to="/organization-users" className="card">
                        <h4>Total Users</h4>
                        <h1>{totalUsers}</h1>
                        <p>View Users</p>
                    </Link>

                    <div className="card">
                        <h4>Lost Items</h4>
                        <h1>{lostItems}</h1>
                    </div>

                    <div className="card">
                        <h4>Found Items</h4>
                        <h1>{foundItems}</h1>
                    </div>

                </div>

                <div className="claims-section">

                    <div className="claims-header">
                        <h3>Recent Claims</h3>
                        <Link to="/organization-view">View All</Link>
                    </div>

                    <table>
                        <thead>
                        <tr>
                            <th>User ID</th>
                            <th>User Name</th>
                            <th>Details</th>
                            <th>Lost or Found</th>
                            <th>Status</th>
                            <th>Claim Date</th>
                        </tr>
                        </thead>

                        <tbody>
                        {claims.length > 0 ? (
                            claims.map((claim) => (
                                <tr key={claim.id}>
                                    <td>{claim.userId}</td>
                                    <td>{claim.userName}</td>
                                    <td>{claim.details}</td>
                                    <td>{claim.type}</td>
                                    <td>{claim.status}</td>
                                    <td>{claim.date}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="6" className="no-data">
                                    No recent claims found.
                                </td>
                            </tr>
                        )}
                        </tbody>
                    </table>

                </div>

            </div>
        </div>
    );
}

export default OrganizationHome;
