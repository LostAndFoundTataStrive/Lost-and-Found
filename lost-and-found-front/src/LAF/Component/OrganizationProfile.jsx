import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./OrganizationProfile.css";

function getStoredOrg() {
    const savedOrg = localStorage.getItem("loggedInOrganization");
    const savedProfile = localStorage.getItem("laf_user_profile");
    if (!savedOrg && !savedProfile) return null;

    const raw = JSON.parse(savedOrg || savedProfile);
    return {
        organizationid: raw.organizationid ?? raw.organizationId ?? "",
        organizationname: raw.organizationname || raw.fullName || "",
        organizationtype: raw.organizationtype || "",
        organizationemail: raw.organizationemail || raw.email || "",
        organizationaddress: raw.organizationaddress || "",
        organizationstatus: raw.organizationstatus || "ACTIVE",
        organizationcreatedat: raw.organizationcreatedat || ""
    };
}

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
        const org = getStoredOrg();
        if (!org || !org.organizationid) {
            navigate("/login");
            return;
        }

        setOrganization(org);

        // Sync latest organization details from MySQL
        const syncOrg = async () => {
            try {
                const res = await fetch(`http://localhost:8080/organization/fetch/${org.organizationid}`);
                if (!res.ok) return;
                const dbOrg = await res.json();
                if (dbOrg) {
                    setOrganization({
                        organizationid: dbOrg.organizationid ?? "",
                        organizationname: dbOrg.organizationname ?? "",
                        organizationtype: dbOrg.organizationtype ?? "",
                        organizationemail: dbOrg.organizationemail ?? "",
                        organizationaddress: dbOrg.organizationaddress ?? "",
                        organizationstatus: dbOrg.organizationstatus ?? "",
                        organizationcreatedat: dbOrg.organizationcreatedat ?? ""
                    });
                    localStorage.setItem("loggedInOrganization", JSON.stringify(dbOrg));
                }
            } catch (err) {
                console.warn("Could not sync organization details:", err);
            }
        };

        syncOrg();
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
            const res = await fetch(
                `http://localhost:8080/organization/update/${organization.organizationid}`,
                {
                    method: "PUT",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify(organization)
                }
            );

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || "Could not update profile.");
            }

            const updated = await res.json();

            localStorage.setItem("loggedInOrganization", JSON.stringify(updated));
            window.dispatchEvent(new Event("laf_data_updated"));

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
        localStorage.removeItem("laf_user_profile");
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
                    <Link to="/organization">Home</Link>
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