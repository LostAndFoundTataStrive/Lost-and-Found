import { useEffect, useState } from "react";
import Header from "./Header";
import "./ViewPage.css";

const normalizeStatus = (rawStatus) => {
    const s = String(rawStatus || "").toUpperCase();
    if (s === "APPROVED" || s === "ONGOING" || s === "COMPLETED") {
        return s;
    }
    return "PENDING";
};

const ViewPage = () => {
    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const loggedInUserId = savedProfile?.userId ? Number(savedProfile.userId) : null;

    // Fetch Lost and Found items for the logged-in user
    const fetchAllItems = async () => {
        try {
            setLoading(true);
            setError("");

            if (!loggedInUserId) {
                setItems([]);
                return;
            }

            const [lostRes, foundRes] = await Promise.all([
                fetch("http://localhost:8080/lost/fetch"),
                fetch("http://localhost:8080/foundReports/fetch")
            ]);

            if (!lostRes.ok || !foundRes.ok) {
                throw new Error("Failed to fetch item details");
            }

            const lostData = await lostRes.json();
            const foundData = await foundRes.json();

            const formattedLost = (Array.isArray(lostData) ? lostData : []).map((item) => ({
                rowKey: `Lost-${item.lostReportId}`,
                id: item.lostReportId,
                userId: item.user?.userId ?? null,
                itemName: item.itemName,
                category: item.category?.categoryName || item.category?.categoryId || "-",
                location: item.location?.locationname || item.location?.locationid || "-",
                type: "Lost",
                status: normalizeStatus(item.status),
                date: item.lostDate,
                createdAt: item.createdAt
            }));

            const formattedFound = (Array.isArray(foundData) ? foundData : []).map((item) => ({
                rowKey: `Found-${item.foundReportId}`,
                id: item.foundReportId,
                userId: item.user?.userId ?? null,
                itemName: item.itemName,
                category: item.category?.categoryName || item.category?.categoryId || "-",
                location: item.location?.locationname || item.location?.locationid || "-",
                type: "Found",
                status: normalizeStatus(item.status),
                date: item.foundDate,
                createdAt: item.createdAt
            }));

            // Strictly show only the logged-in user's own items
            const combined = [...formattedLost, ...formattedFound].filter(
                (item) => Number(item.userId) === loggedInUserId
            );

            // Sort newest items first
            combined.sort((a, b) => {
                const dateA = new Date(a.createdAt || a.date || 0).getTime();
                const dateB = new Date(b.createdAt || b.date || 0).getTime();
                return dateB - dateA;
            });

            setItems(combined);
        } catch (err) {
            console.error("Error fetching items:", err);
            setError("Unable to load Lost and Found items. Please check your backend.");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAllItems();
        window.addEventListener("laf_data_updated", fetchAllItems);
        return () => {
            window.removeEventListener("laf_data_updated", fetchAllItems);
        };
    }, [loggedInUserId]);

    // Search by item name, location, category, type, or status
    const filteredItems = items.filter((item) => {
        const search = searchTerm.toLowerCase();

        return (
            String(item.itemName || "").toLowerCase().includes(search) ||
            String(item.location || "").toLowerCase().includes(search) ||
            String(item.category || "").toLowerCase().includes(search) ||
            String(item.type || "").toLowerCase().includes(search) ||
            String(item.status || "").toLowerCase().includes(search)
        );
    });

    return (
        <>
            <Header />
            <div className="viewall-container">
                <div className="viewall-header">
                    <h2>Recent Lost &amp; Found Items</h2>

                    <div className="viewall-search">
                        <input
                            type="text"
                            placeholder="Search by item or location..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {loading && <p className="viewall-message">Loading items...</p>}
                {error && <p className="viewall-error">{error}</p>}

                {!loading && !error && (
                    <div className="viewall-table-wrapper">
                        <table className="viewall-table">
                            <thead>
                                <tr>
                                    <th>Item ID</th>
                                    <th>Item Name</th>
                                    <th>Category</th>
                                    <th>Location</th>
                                    <th>Lost or Found</th>
                                    <th>Status</th>
                                    <th>Date</th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredItems.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="no-items">
                                            No items found.
                                        </td>
                                    </tr>
                                ) : (
                                    filteredItems.map((item) => (
                                        <tr key={item.rowKey}>
                                            <td>{item.id}</td>
                                            <td>{item.itemName}</td>
                                            <td>{item.category}</td>
                                            <td>{item.location}</td>
                                            <td>
                                                <span
                                                    className={
                                                        item.type === "Lost"
                                                            ? "lost-label"
                                                            : "found-label"
                                                    }
                                                >
                                                    {item.type}
                                                </span>
                                            </td>
                                            <td>{item.status}</td>
                                            <td>{item.date}</td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </>
    );
};

export default ViewPage;