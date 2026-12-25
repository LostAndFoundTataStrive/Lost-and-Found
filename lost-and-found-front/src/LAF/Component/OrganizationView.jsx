
import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./OrganizationView.css";

function OrganizationView() {

    const [search, setSearch] = useState("");
    const [claims] = useState([]);

    const filteredClaims = claims.filter((claim) =>
        Object.values(claim).some((value) =>
            String(value).toLowerCase().includes(search.toLowerCase())
        )
    );

    return (
        <div className="main-container">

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
                <h1>All Claims</h1>
                <p>View and manage claims submitted by users</p>
            </div>

            <div className="claims-container">

                <div className="claims-header">
                    <h2>Claims Information</h2>

                    <input
                        type="text"
                        placeholder="Search claims"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="search-input"
                    />
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                        <tr>
                            <th>Claim ID</th>
                            <th>User ID</th>
                            <th>User Name</th>
                            <th>Item Details</th>
                            <th>Lost or Found</th>
                            <th>Status</th>
                            <th>Claim Date</th>
                        </tr>
                        </thead>

                        <tbody>
                        {filteredClaims.length > 0 ? (
                            filteredClaims.map((claim, index) => (
                                <tr key={claim.claimId || index}>
                                    <td>{claim.claimId}</td>
                                    <td>{claim.userId}</td>
                                    <td>{claim.userName}</td>
                                    <td>{claim.itemDetails}</td>
                                    <td>{claim.lostOrFound}</td>
                                    <td>{claim.status}</td>
                                    <td>{claim.claimDate}</td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan="7" className="no-claims">
                                    No claims available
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

export default OrganizationView;
