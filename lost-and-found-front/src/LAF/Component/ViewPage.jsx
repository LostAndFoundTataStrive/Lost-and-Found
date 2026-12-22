
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ViewPage.css";

const formatStatus = (rawStatus) => {
    const status = String(rawStatus || "").toUpperCase();

    if (
        status === "COMPLETED" ||
        status === "CLAIMED" ||
        status === "RESOLVED" ||
        status === "APPROVED" ||
        status === "RETURNED" ||
        status === "CLOSED"
    ) {
        return "Completed";
    }

    return "Pending";
};

const ViewAll = () => {

    const [items, setItems] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Fetch all Lost and Found items
    const fetchAllItems = async () => {
        try {
            setLoading(true);
            setError("");

            const [lostRes, foundRes] = await Promise.all([
                fetch("http://localhost:8080/lost/fetch"),
                fetch("http://localhost:8080/foundReports/fetch")
            ]);

            if (!lostRes.ok || !foundRes.ok) {
                throw new Error("Failed to fetch item details");
            }

            const lostData = await lostRes.json();
            const foundData = await foundRes.json();

            const formattedLost = (Array.isArray(lostData) ? lostData : [])
                .map((item) => ({
                    id: item.lostReportId,
                    itemName: item.itemName,
                    category:
                        item.category?.categoryName ||
                        item.category?.categoryId || "-",
                    location:
                        item.location?.locationname ||
                        item.location?.locationid || "-",
                    type: "Lost",
                    status: formatStatus(item.status),
                    date: item.lostDate,
                    createdAt: item.createdAt
                }));

            const formattedFound = (Array.isArray(foundData) ? foundData : [])
                .map((item) => ({
                    id: item.foundReportId,
                    itemName: item.itemName,
                    category:
                        item.category?.categoryName ||
                        item.category?.categoryId || "-",
                    location:
                        item.location?.locationname ||
                        item.location?.locationid || "-",
                    type: "Found",
                    status: formatStatus(item.status),
                    date: item.foundDate,
                    createdAt: item.createdAt
                }));

            const combined = [...formattedLost, ...formattedFound];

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
    }, []);

    // Search by item name or location
    const filteredItems = items.filter((item) => {
        const search = searchTerm.toLowerCase();

        return (
            String(item.itemName || "").toLowerCase().includes(search) ||
            String(item.location || "").toLowerCase().includes(search) ||
            String(item.category || "").toLowerCase().includes(search) ||
            String(item.type || "").toLowerCase().includes(search)
        );
    });

    return (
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

            {loading && (
                <p className="viewall-message">Loading items...</p>
            )}

            {error && (
                <p className="viewall-error">{error}</p>
            )}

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
                                    <tr key={`${item.type}-${item.id}`}>
                                        <td>{item.id}</td>
                                        <td>{item.itemName}</td>
                                        <td>{item.category}</td>
                                        <td>{item.location}</td>
                                        <td>
                                            <span className={
                                                item.type === "Lost"
                                                    ? "lost-label"
                                                    : "found-label"
                                            }>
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

            <div className="viewall-back">
                <Link to="/">Back to Home</Link>
            </div>

        </div>
    );
};

export default ViewAll;
