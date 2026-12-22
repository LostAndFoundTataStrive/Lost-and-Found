import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Section.css";

const formatStatus = (rawStatus) => {
    const s = String(rawStatus || "").toUpperCase();
    if (
        s === "COMPLETED" ||
        s === "CLAIMED" ||
        s === "RESOLVED" ||
        s === "APPROVED" ||
        s === "RETURNED" ||
        s === "CLOSED"
    ) {
        return "Completed";
    }
    return "Pending";
};

const Title = () => {
    return (
        <div className="left">
            <h3>Recent Lost & Found Items</h3>
        </div>
    );
};

const Search = ({ searchTerm, setSearchTerm }) => {
    return (
        <div className="search">
            <input
                type="text"
                placeholder="Search by item or location..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="button">🔍</button>
        </div>
    );
};

const View = () => {
    return (
        <div className="view">
            <Link to="/view">View All</Link>
        </div>
    );
};

const Table = ({ items, onEdit, onDelete }) => {
    return (
        <div className="table-wrapper">
            <table className="list-table">
                <thead>
                    <tr>
                        <th>Item ID</th>
                        <th>User ID</th>
                        <th>Item Name</th>
                        <th>Date</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Lost/Found</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.length === 0 ? (
                        <tr>
                            <td colSpan="9" style={{ textAlign: "center", padding: "20px" }}>
                                No items reported yet.
                            </td>
                        </tr>
                    ) : (
                        items.map((item) => (
                            <tr key={`${item.type}-${item.id}`}>
                                <td>{item.id}</td>
                                <td>{item.userId}</td>
                                <td>{item.itemName}</td>
                                <td>{item.date}</td>
                                <td>{item.category}</td>
                                <td>{item.location}</td>
                                <td>{item.type}</td>
                                <td>{item.status}</td>
                                <td>
                                    <button
                                        type="button"
                                        onClick={() => onEdit(item)}
                                        style={{ marginRight: "6px", cursor: "pointer" }}
                                    >
                                        Update
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => onDelete(item)}
                                        style={{ color: "#dc2626", cursor: "pointer" }}
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))
                    )}
                </tbody>
            </table>
        </div>
    );
};

const Section = ({ onPendingCountChange }) => {
    const navigate = useNavigate();
    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");

    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const loggedInUserId = savedProfile?.userId ? Number(savedProfile.userId) : null;
    const userRole = String(savedProfile?.userRole || savedProfile?.role || "USER").toUpperCase();
    const isOrganization =
        userRole === "ORGANIZATION" || userRole === "ORG" || userRole === "ADMIN";

    // FETCH
    const fetchAllItems = async () => {
        try {
            const [lostRes, foundRes] = await Promise.all([
                fetch("http://localhost:8080/lost/fetch"),
                fetch("http://localhost:8080/foundReports/fetch")
            ]);

            const lostData = await lostRes.json();
            const foundData = await foundRes.json();

            const formattedLost = (Array.isArray(lostData) ? lostData : []).map((item) => ({
                id: item.lostReportId,
                userId: item.user?.userId ?? "-",
                itemName: item.itemName,
                date: item.lostDate,
                category: item.category?.categoryName || item.category?.categoryId || "-",
                location: item.location?.locationname || item.location?.locationid || "-",
                type: "Lost",
                status: formatStatus(item.status),
                createdAt: item.createdAt,
                raw: item
            }));

            const formattedFound = (Array.isArray(foundData) ? foundData : []).map((item) => ({
                id: item.foundReportId,
                userId: item.user?.userId ?? "-",
                itemName: item.itemName,
                date: item.foundDate,
                category: item.category?.categoryName || item.category?.categoryId || "-",
                location: item.location?.locationname || item.location?.locationid || "-",
                type: "Found",
                status: formatStatus(item.status),
                createdAt: item.createdAt,
                raw: item
            }));

            // Show all items for Organization/Admin; only the logged-in user's items for regular users
            const combined = [...formattedLost, ...formattedFound]
                .filter((item) => {
                    if (isOrganization) return true;
                    if (!loggedInUserId) return false;
                    return Number(item.userId) === loggedInUserId;
                })
                .sort((a, b) => {
                    const timeA = new Date(a.createdAt || a.date || 0).getTime();
                    const timeB = new Date(b.createdAt || b.date || 0).getTime();
                    if (timeB !== timeA) return timeB - timeA;

                    const dateA = new Date(a.date || 0).getTime();
                    const dateB = new Date(b.date || 0).getTime();
                    if (dateB !== dateA) return dateB - dateA;

                    return Number(b.id || 0) - Number(a.id || 0);
                });

            setItems(combined);

            if (typeof onPendingCountChange === "function") {
                const pendingCount = combined.filter((item) => item.status === "Pending").length;
                onPendingCountChange(pendingCount);
            }
        } catch (err) {
            console.error("Error fetching items:", err);
        }
    };

    useEffect(() => {
        fetchAllItems();

        window.addEventListener("laf_data_updated", fetchAllItems);
        return () => window.removeEventListener("laf_data_updated", fetchAllItems);
    }, []);

    // Navigate to /lost or /found with the selected row's details
    const handleEdit = (item) => {
        const targetPath = item.type === "Lost" ? "/lost" : "/found";
        navigate(targetPath, { state: { editItem: item.raw } });
    };

    // DELETE
    const handleDelete = async (item) => {
        if (!window.confirm(`Are you sure you want to delete "${item.itemName}"?`)) return;

        const baseUrl =
            item.type === "Lost"
                ? `http://localhost:8080/lost/delete/${item.id}`
                : `http://localhost:8080/foundReports/delete/${item.id}`;

        try {
            const res = await fetch(baseUrl, {
                method: "DELETE"
            });

            if (!res.ok) {
                alert(`Failed to delete item (${res.status})`);
                return;
            }

            await fetchAllItems();
            window.dispatchEvent(new Event("laf_data_updated"));
        } catch (err) {
            console.error("Error deleting item:", err);
            alert("Cannot reach Spring Boot backend on http://localhost:8080");
        }
    };

    const filteredLatest5 = items
        .filter((item) => {
            const q = searchTerm.toLowerCase();
            return (
                String(item.itemName || "").toLowerCase().includes(q) ||
                String(item.location || "").toLowerCase().includes(q)
            );
        })
        .slice(0, 5);

    return (
        <div className="section">
            <Title />
            <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
            <View />
            <Table
                items={filteredLatest5}
                onEdit={handleEdit}
                onDelete={handleDelete}
            />
        </div>
    );
};

export default Section;