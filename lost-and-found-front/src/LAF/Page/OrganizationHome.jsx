import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./OrganizationHome.css";

function getStoredOrg() {
    const savedOrg = localStorage.getItem("loggedInOrganization");
    const savedProfile = localStorage.getItem("laf_user_profile");
    if (!savedOrg && !savedProfile) return null;

    const raw = JSON.parse(savedOrg || savedProfile);
    return {
        ...raw,
        organizationid: raw.organizationid ?? raw.organizationId ?? "",
        organizationname: raw.organizationname || raw.fullName || "Organization",
        organizationemail: raw.organizationemail || raw.email || "",
        organizationtype: raw.organizationtype || "",
        organizationaddress: raw.organizationaddress || "",
        organizationstatus: raw.organizationstatus || "ACTIVE",
        organizationcreatedat: raw.organizationcreatedat || ""
    };
}

function OrganizationHome() {
    const navigate = useNavigate();

    const [orgName, setOrgName] = useState("Organization");
    const [totalUsers, setTotalUsers] = useState(0);
    const [lostItems, setLostItems] = useState(0);
    const [foundItems, setFoundItems] = useState(0);
    const [recentReports, setRecentReports] = useState([]);
    const [loading, setLoading] = useState(true);

    const loadDashboardData = async () => {
        const org = getStoredOrg();
        if (!org || !org.organizationid) {
            navigate("/login");
            return;
        }

        const orgId = Number(org.organizationid);
        setOrgName(org.organizationname);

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

            const orgUsers = (Array.isArray(usersData) ? usersData : []).filter(
                (u) => Number(u.organization?.organizationid) === orgId
            );
            const orgUserIds = new Set(orgUsers.map((u) => Number(u.userId)));

            const orgLost = (Array.isArray(lostData) ? lostData : []).filter(
                (l) =>
                    Number(l.organization?.organizationid) === orgId ||
                    orgUserIds.has(Number(l.user?.userId))
            );
            const orgFound = (Array.isArray(foundData) ? foundData : []).filter(
                (f) =>
                    Number(f.organization?.organizationid) === orgId ||
                    orgUserIds.has(Number(f.user?.userId))
            );

            const formattedLost = orgLost.map((l) => ({
                id: `lost-${l.lostReportId}`,
                userId: l.user?.userId ?? "-",
                userName: l.user?.userFullName || "-",
                details: l.itemName || l.description || "-",
                type: "Lost",
                status: l.status || "OPEN",
                date: l.lostDate || l.createdAt || "-"
            }));

            const formattedFound = orgFound.map((f) => ({
                id: `found-${f.foundReportId}`,
                userId: f.user?.userId ?? "-",
                userName: f.user?.userFullName || "-",
                details: f.itemName || f.description || "-",
                type: "Found",
                status: f.status || "AVAILABLE",
                date: f.foundDate || f.createdAt || "-"
            }));

            setTotalUsers(orgUsers.length);
            setLostItems(orgLost.length);
            setFoundItems(orgFound.length);
            setRecentReports([...formattedLost, ...formattedFound].slice(0, 6));
        } catch (err) {
            console.error("Error loading organization dashboard:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadDashboardData();
        window.addEventListener("laf_data_updated", loadDashboardData);
        return () => window.removeEventListener("laf_data_updated", loadDashboardData);
    }, [navigate]);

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

                <h2>{orgName}</h2>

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

                    <Link to="/organization-view" className="card">
                        <h4>Lost Items</h4>
                        <h1>{lostItems}</h1>
                    </Link>

                    <Link to="/organization-view" className="card">
                        <h4>Found Items</h4>
                        <h1>{foundItems}</h1>
                    </Link>
                </div>

                <div className="claims-section">
                    <div className="claims-header">
                        <h3>Recent Lost & Found Reports</h3>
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
                                <th>Date</th>
                            </tr>
                        </thead>

                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="no-data">
                                        Loading reports...
                                    </td>
                                </tr>
                            ) : recentReports.length > 0 ? (
                                recentReports.map((report) => (
                                    <tr key={report.id}>
                                        <td>{report.userId}</td>
                                        <td>{report.userName}</td>
                                        <td>{report.details}</td>
                                        <td>{report.type}</td>
                                        <td>{report.status}</td>
                                        <td>{report.date}</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="6" className="no-data">
                                        No lost or found reports found.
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