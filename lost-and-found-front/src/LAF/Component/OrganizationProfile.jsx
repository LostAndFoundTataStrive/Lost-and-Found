
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { organizationApi } from "../../api";
import "./OrganizationProfile.css";

function OrganizationProfile() {
    const navigate = useNavigate();

    const [organization, setOrganization] = useState({
        organizationid: "",
        organizationname: "",
        organizationtype: "",
        organizationemail: "",
        organizationaddress: "",
        organizationstatus: "",
        organizationcreatedat: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        const saved = localStorage.getItem("loggedInOrganization");

        if (!saved) {
            navigate("/login");
            return;
        }

        const org = JSON.parse(saved);

        setOrganization({
            organizationid: org.organizationid ?? "",
            organizationname: org.organizationname ?? "",
            organizationtype: org.organizationtype ?? "",
            organizationemail: org.organizationemail ?? "",
            organizationaddress: org.organizationaddress ?? "",
            organizationstatus: org.organizationstatus ?? "",
            organizationcreatedat: org.organizationcreatedat ?? ""
        });
    }, [navigate]);

    const handleChange = (e) => {
        setOrganization({
            ...organization,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setMessage("");
        setError("");

        try {
            const updated = await organizationApi.update(
                organization.organizationid,
                organization
            );

            localStorage.setItem(
                "loggedInOrganization",
                JSON.stringify(updated)
            );

            setOrganization((previous) => ({
                ...previous,
                ...updated
            }));

            setMessage("Profile updated successfully.");
        } catch (err) {
            setError(err.message || "Could not update profile.");
        }
    };

    const logout = () => {
        localStorage.removeItem("loggedInOrganization");
        navigate("/login");
    };

    return (
        <div className="main-container">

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

                    <button type="button" onClick={logout}>
                        Logout
                    </button>
                </div>

            </nav>

            <div className="profile-container">

                <h1>Organization Profile</h1>

                {message && <p>{message}</p>}
                {error && <p className="form-error">{error}</p>}

                <form onSubmit={handleSubmit}>

                    <label>Organization ID</label>
                    <input
                        name="organizationid"
                        value={organization.organizationid}
                        readOnly
                    />

                    <label>Organization Name</label>
                    <input
                        name="organizationname"
                        value={organization.organizationname}
                        onChange={handleChange}
                        required
                    />

                    <label>Organization Type</label>
                    <select
                        name="organizationtype"
                        value={organization.organizationtype}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Type</option>
                        <option>School</option>
                        <option>College</option>
                        <option>University</option>
                        <option>Government Organization</option>
                        <option>Private Organization</option>
                        <option>NGO</option>
                        <option>Other</option>
                    </select>

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="organizationemail"
                        value={organization.organizationemail}
                        onChange={handleChange}
                        required
                    />

                    <label>Address</label>
                    <input
                        name="organizationaddress"
                        value={organization.organizationaddress}
                        onChange={handleChange}
                        required
                    />

                    <label>Status</label>
                    <input
                        value={organization.organizationstatus}
                        readOnly
                    />

                    <label>Created At</label>
                    <input
                        value={organization.organizationcreatedat}
                        readOnly
                    />

                    <button type="submit">
                        Save Profile
                    </button>

                </form>

            </div>

        </div>
    );
}

export default OrganizationProfile;
