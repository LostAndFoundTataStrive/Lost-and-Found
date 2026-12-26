import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./OrganizationView.css";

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

const REPORT_STATUS_OPTIONS = ["PENDING", "APPROVED", "ONGOING", "COMPLETED"];

const normalizeStatus = (rawStatus) => {
    const s = String(rawStatus || "").toUpperCase();
    if (s === "APPROVED" || s === "ONGOING" || s === "COMPLETED") {
        return s;
    }
    // Any legacy status (OPEN, AVAILABLE, MATCHED, etc.) defaults to PENDING
    return "PENDING";
};

function OrganizationView() {
    const navigate = useNavigate();

    const [search, setSearch] = useState("");
    const [records, setRecords] = useState([]);
    const [filterType, setFilterType] = useState("ALL"); // ALL | LOST | FOUND | CLAIMS
    const [loading, setLoading] = useState(true);
    const [updatingKey, setUpdatingKey] = useState(null);
    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const loadReportsAndClaims = async () => {
        const org = getStoredOrg();
        if (!org || !org.organizationid) {
            navigate("/login");
            return;
        }

        const orgId = Number(org.organizationid);

        try {
            setLoading(true);
            const [usersRes, lostRes, foundRes, claimsRes] = await Promise.all([
                fetch("http://localhost:8080/user/fetch"),
                fetch("http://localhost:8080/lost/fetch"),
                fetch("http://localhost:8080/foundReports/fetch"),
                fetch("http://localhost:8080/Claims/fetch")
            ]);

            const usersData = usersRes.ok ? await usersRes.json() : [];
            const lostData = lostRes.ok ? await lostRes.json() : [];
            const foundData = foundRes.ok ? await foundRes.json() : [];
            const claimsData = claimsRes.ok ? await claimsRes.json() : [];

            const orgUserIds = new Set(
                (Array.isArray(usersData) ? usersData : [])
                    .filter((u) => Number(u.organization?.organizationid) === orgId)
                    .map((u) => Number(u.userId))
            );

            // 1. Organization's Lost Reports
            const formattedLost = (Array.isArray(lostData) ? lostData : [])
                .filter(
                    (l) =>
                        Number(l.organization?.organizationid) === orgId ||
                        orgUserIds.has(Number(l.user?.userId))
                )
                .map((l) => ({
                    rowKey: `lost-${l.lostReportId}`,
                    id: l.lostReportId,
                    userId: l.user?.userId ?? "-",
                    userName: l.user?.userFullName || "-",
                    itemDetails: l.itemName
                        ? `${l.itemName}${l.description ? ` - ${l.description}` : ""}`
                        : l.description || "-",
                    lostOrFound: "Lost",
                    status: normalizeStatus(l.status),
                    date: l.lostDate || l.createdAt || "-",
                    raw: l
                }));

            // 2. Organization's Found Reports
            const formattedFound = (Array.isArray(foundData) ? foundData : [])
                .filter(
                    (f) =>
                        Number(f.organization?.organizationid) === orgId ||
                        orgUserIds.has(Number(f.user?.userId))
                )
                .map((f) => ({
                    rowKey: `found-${f.foundReportId}`,
                    id: f.foundReportId,
                    userId: f.user?.userId ?? "-",
                    userName: f.user?.userFullName || "-",
                    itemDetails: f.itemName
                        ? `${f.itemName}${f.description ? ` - ${f.description}` : ""}`
                        : f.description || "-",
                    lostOrFound: "Found",
                    status: normalizeStatus(f.status),
                    date: f.foundDate || f.createdAt || "-",
                    raw: f
                }));

            // 3. Organization's Claims
            const formattedClaims = (Array.isArray(claimsData) ? claimsData : [])
                .filter((c) => {
                    const claimOrgId =
                        c.lostReportId?.organization?.organizationid ||
                        c.foundReportId?.organization?.organizationid ||
                        c.userId?.organization?.organizationid;
                    return (
                        Number(claimOrgId) === orgId ||
                        orgUserIds.has(Number(c.userId?.userId))
                    );
                })
                .map((c) => ({
                    rowKey: `claim-${c.claimid}`,
                    id: c.claimid,
                    userId: c.userId?.userId ?? "-",
                    userName: c.userId?.userFullName || "-",
                    itemDetails:
                        c.lostReportId?.itemName ||
                        c.foundReportId?.itemName ||
                        c.verification_details ||
                        "-",
                    lostOrFound: "Claim",
                    status: normalizeStatus(c.claims_status),
                    date: c.claims_created_at || "-",
                    raw: c
                }));

            setRecords([...formattedLost, ...formattedFound, ...formattedClaims]);
        } catch (err) {
            console.error("Error fetching organization reports:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadReportsAndClaims();
        window.addEventListener("laf_data_updated", loadReportsAndClaims);
        return () => window.removeEventListener("laf_data_updated", loadReportsAndClaims);
    }, [navigate]);

    const handleStatusChange = async (rec, newStatus) => {
        setMessage("");
        setError("");
        setUpdatingKey(rec.rowKey);

        let url = "";
        let payload = {};

        if (rec.lostOrFound === "Lost") {
            url = `http://localhost:8080/lost/update/${rec.id}`;
            payload = { ...rec.raw, status: newStatus };
        } else if (rec.lostOrFound === "Found") {
            url = `http://localhost:8080/foundReports/update/${rec.id}`;
            payload = { ...rec.raw, status: newStatus };
        } else {
            url = `http://localhost:8080/Claims/update/${rec.id}`;
            payload = {
                ...rec.raw,
                claims_status: newStatus,
                reviewed_at: new Date().toISOString().split("T")[0]
            };
        }

        try {
            const res = await fetch(url, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const msg = await res.text();
                throw new Error(msg || `Failed to update status (${res.status})`);
            }

            setRecords((prev) =>
                prev.map((item) =>
                    item.rowKey === rec.rowKey
                        ? { ...item, status: newStatus, raw: payload }
                        : item
                )
            );
            setMessage(`Updated ${rec.lostOrFound} #${rec.id} status to ${newStatus}.`);
            window.dispatchEvent(new Event("laf_data_updated"));
        } catch (err) {
            console.error("Status update error:", err);
            setError(err.message || "Could not update status.");
        } finally {
            setUpdatingKey(null);
        }
    };

    const filteredRecords = records.filter((rec) => {
        const matchesType =
            filterType === "ALL" ||
            (filterType === "LOST" && rec.lostOrFound === "Lost") ||
            (filterType === "FOUND" && rec.lostOrFound === "Found") ||
            (filterType === "CLAIMS" && rec.lostOrFound === "Claim");

        const matchesSearch = Object.values(rec).some((value) =>
            typeof value === "string" || typeof value === "number"
                ? String(value).toLowerCase().includes(search.toLowerCase())
                : false
        );

        return matchesType && matchesSearch;
    });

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
                    <Link to="/organization-view">Reports & Claims</Link>
                    <Link to="/organization-profile">Profile</Link>
                    <button type="button" onClick={logout}>
                        Logout
                    </button>
                </div>
            </nav>

            <div className="page-heading">
                <h1>Lost, Found & Claims</h1>
                <p>View and update the status of reports and claims for your organization</p>
            </div>

            <div className="claims-container">
                {message && <p style={{ color: "green", marginBottom: "10px" }}>{message}</p>}
                {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}

                <div className="claims-header">
                    <h2>Organization Reports</h2>

                    <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <select
                            value={filterType}
                            onChange={(e) => setFilterType(e.target.value)}
                            className="search-input"
                        >
                            <option value="ALL">All Records</option>
                            <option value="LOST">Lost Reports</option>
                            <option value="FOUND">Found Reports</option>
                            <option value="CLAIMS">Claims</option>
                        </select>

                        <input
                            type="text"
                            placeholder="Search reports..."
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            className="search-input"
                        />
                    </div>
                </div>

                <div className="table-wrapper">
                    <table>
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>User ID</th>
                                <th>User Name</th>
                                <th>Item Details</th>
                                <th>Type</th>
                                <th>Status</th>
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="7" className="no-claims">
                                        Loading reports...
                                    </td>
                                </tr>
                            ) : filteredRecords.length > 0 ? (
                                filteredRecords.map((rec) => (
                                    <tr key={rec.rowKey}>
                                        <td>{rec.id}</td>
                                        <td>{rec.userId}</td>
                                        <td>{rec.userName}</td>
                                        <td>{rec.itemDetails}</td>
                                        <td>{rec.lostOrFound}</td>
                                        <td>
                                            <select
                                                value={rec.status}
                                                disabled={updatingKey === rec.rowKey}
                                                onChange={(e) =>
                                                    handleStatusChange(rec, e.target.value)
                                                }
                                                className="search-input"
                                            >
                                                {REPORT_STATUS_OPTIONS.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </td>
                                        <td>{rec.date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="7" className="no-claims">
                                        No reports or claims available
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