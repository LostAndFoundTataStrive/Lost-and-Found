import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FoundForm.css";

const DEFAULT_CATEGORIES = [
    { categoryName: "Electronics", categoryDescription: "Phones, laptops, chargers, headphones, and gadgets" },
    { categoryName: "Wallets & Purses", categoryDescription: "Wallets, purses, credit cards, and cash holders" },
    { categoryName: "Keys", categoryDescription: "Room keys, bike keys, car keys, and keychains" },
    { categoryName: "Bags & Luggage", categoryDescription: "Backpacks, handbags, laptop bags, and suitcases" },
    { categoryName: "ID Cards & Documents", categoryDescription: "College IDs, Aadhar, PAN, driving license, and folders" },
    { categoryName: "Books & Stationery", categoryDescription: "Textbooks, notebooks, pens, and calculators" },
    { categoryName: "Clothing & Accessories", categoryDescription: "Jackets, caps, watches, glasses, and jewelry" },
    { categoryName: "Other", categoryDescription: "Any other miscellaneous lost or found items" }
];

const EMPTY_FORM = {
    categoryName: "",
    locationName: "",
    itemName: "",
    foundDate: "",
    description: "",
    imageUrl: "",
    status: "PENDING"
};

const FoundForm = () => {
    const navigate = useNavigate();
    const routerLocation = useLocation();
    const passedEditItem = routerLocation.state?.editItem || null;

    const [categories, setCategories] = useState([]);
    const [locations, setLocations] = useState([]);
    const [foundReports, setFoundReports] = useState([]);
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const [currentUser, setCurrentUser] = useState({
        userId: "",
        organizationId: "",
        userRole: "USER"
    });
    const [formData, setFormData] = useState(EMPTY_FORM);

    const isOrganization = ["ORGANIZATION", "ORG", "ADMIN"].includes(
        String(currentUser.userRole || "USER").toUpperCase()
    );

    const fetchFoundReports = async () => {
        try {
            const res = await fetch("http://localhost:8080/foundReports/fetch");
            const data = await res.json();
            setFoundReports(Array.isArray(data) ? data : []);
        } catch (err) {
            console.error("Error loading found reports:", err);
        }
    };

    // Load user profile, dropdown data, and any item passed from Section.jsx
    useEffect(() => {
        const saved = localStorage.getItem("laf_user_profile");
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                setCurrentUser({
                    userId: parsed?.userId || "",
                    organizationId: parsed?.organizationId || "",
                    userRole: parsed?.userRole || parsed?.role || "USER"
                });
            } catch (err) {
                console.error("Error parsing saved profile:", err);
            }
        }

        if (passedEditItem) {
            setEditingId(passedEditItem.foundReportId);
            setFormData({
                categoryName: passedEditItem.category?.categoryName || "",
                locationName: passedEditItem.location?.locationname || "",
                itemName: passedEditItem.itemName || "",
                foundDate: passedEditItem.foundDate || "",
                description: passedEditItem.description || "",
                imageUrl: passedEditItem.imageUrl || "",
                status: passedEditItem.status || "PENDING"
            });
        }

        fetch("http://localhost:8080/categories/fetch")
            .then((res) => res.json())
            .then((data) => setCategories(Array.isArray(data) ? data : []))
            .catch((err) => console.error("Error loading categories:", err));

        fetch("http://localhost:8080/location/fetch")
            .then((res) => res.json())
            .then((data) => setLocations(Array.isArray(data) ? data : []))
            .catch((err) => console.error("Error loading locations:", err));

        fetchFoundReports();
    }, [passedEditItem]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        setFormData((prev) => ({ ...prev, imageUrl: file.name }));
    };

    const handleEdit = (report) => {
        setError("");
        setSuccess("");
        setEditingId(report.foundReportId);
        setFormData({
            categoryName: report.category?.categoryName || "",
            locationName: report.location?.locationname || "",
            itemName: report.itemName || "",
            foundDate: report.foundDate || "",
            description: report.description || "",
            imageUrl: report.imageUrl || "",
            status: report.status || "PENDING"
        });
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setFormData(EMPTY_FORM);
        setError("");
        setSuccess("");
    };

    const handleDelete = async (id, itemName) => {
        if (!window.confirm(`Are you sure you want to delete "${itemName}"?`)) return;

        setError("");
        setSuccess("");

        try {
            const res = await fetch(`http://localhost:8080/foundReports/delete/${id}`, {
                method: "DELETE"
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to delete (${res.status}): ${msg}`);
                return;
            }

            if (editingId === id) {
                handleCancelEdit();
            }

            setSuccess("Found report deleted successfully!");
            window.dispatchEvent(new Event("laf_data_updated"));
            await fetchFoundReports();
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!currentUser.userId && !editingId) {
            setError("No User ID found. Please register your profile on the Profile page first.");
            return;
        }

        setSubmitting(true);

        const orgId =
            Number(passedEditItem?.organization?.organizationid || currentUser.organizationId) || 1;
        const userId = Number(passedEditItem?.user?.userId || currentUser.userId);
        const typedLocation = formData.locationName.trim();
        const selectedCategoryName = formData.categoryName.trim();

        try {
            let categoryObj = categories.find(
                (cat) => cat.categoryName?.toLowerCase() === selectedCategoryName.toLowerCase()
            );
            let categoryId = categoryObj?.categoryId;

            if (!categoryId) {
                const defaultCat = DEFAULT_CATEGORIES.find(
                    (c) => c.categoryName.toLowerCase() === selectedCategoryName.toLowerCase()
                );

                const catRes = await fetch("http://localhost:8080/categories/insert", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        categoryName: selectedCategoryName,
                        categoryDescription: defaultCat?.categoryDescription || selectedCategoryName
                    })
                });

                if (!catRes.ok) {
                    const catErr = await catRes.text();
                    setError(`Failed to save category (${catRes.status}): ${catErr}`);
                    setSubmitting(false);
                    return;
                }

                const newCategory = await catRes.json();
                categoryId = newCategory.categoryId;
                setCategories((prev) => [...prev, newCategory]);
            }

            let locationObj = locations.find(
                (loc) => loc.locationname?.toLowerCase() === typedLocation.toLowerCase()
            );
            let locationId = locationObj?.locationid;

            if (!locationId) {
                const locRes = await fetch("http://localhost:8080/location/insert", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        organization: { organizationid: orgId },
                        locationname: typedLocation,
                        locationdescription: formData.description || typedLocation
                    })
                });

                if (!locRes.ok) {
                    const locErr = await locRes.text();
                    setError(`Failed to save location (${locRes.status}): ${locErr}`);
                    setSubmitting(false);
                    return;
                }

                const newLocation = await locRes.json();
                locationId = newLocation.locationid;
                setLocations((prev) => [...prev, newLocation]);
            }

            const isUpdating = editingId !== null;
            const originalReport =
                foundReports.find((r) => r.foundReportId === editingId) || passedEditItem;

            const payload = {
                ...(isUpdating ? { foundReportId: Number(editingId) } : {}),
                organization: { organizationid: orgId },
                user: { userId: userId },
                category: { categoryId: Number(categoryId) },
                location: { locationid: Number(locationId) },
                itemName: formData.itemName,
                description: formData.description,
                foundDate: formData.foundDate,
                imageUrl: formData.imageUrl,
                status: isUpdating
                    ? isOrganization
                        ? formData.status
                        : originalReport?.status || "PENDING"
                    : "PENDING"
            };

            const url = isUpdating
                ? `http://localhost:8080/foundReports/update/${editingId}`
                : "http://localhost:8080/foundReports/insert";

            const res = await fetch(url, {
                method: isUpdating ? "PUT" : "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to ${isUpdating ? "update" : "save"} (${res.status}): ${msg}`);
                setSubmitting(false);
                return;
            }

            alert(
                isUpdating
                    ? "Found item updated successfully!"
                    : "Found item submitted successfully!"
            );
            window.dispatchEvent(new Event("laf_data_updated"));
            navigate("/");
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setSubmitting(false);
        }
    };

    const dropdownCategoryNames = Array.from(
        new Set([
            ...categories.map((cat) => cat.categoryName).filter(Boolean),
            ...DEFAULT_CATEGORIES.map((cat) => cat.categoryName)
        ])
    );

    return (
        <div className="found-form">
            <form className="found-card" onSubmit={handleSubmit}>
                <h2>{editingId ? `Update Found Item #${editingId}` : "Report Found Item"}</h2>
                <p className="subtitle">
                    Fill in the details of the item you found so the owner can claim it.
                </p>

                {error && (
                    <p style={{ color: "#dc2626", fontSize: "14px", marginBottom: "16px" }}>
                        {error}
                    </p>
                )}

                {success && (
                    <p style={{ color: "#16a34a", fontSize: "14px", marginBottom: "16px" }}>
                        {success}
                    </p>
                )}

                <div className="form-grid">
                    <div className="form-group">
                        <label>Reported By (User ID)</label>
                        <input
                            type="text"
                            value={
                                passedEditItem?.user?.userId ||
                                currentUser.userId ||
                                "Not registered yet"
                            }
                            readOnly
                            style={{ backgroundColor: "#f3f4f6", cursor: "not-allowed" }}
                        />
                    </div>

                    <div className="form-group">
                        <label>Category</label>
                        <select
                            name="categoryName"
                            value={formData.categoryName}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            {dropdownCategoryNames.map((name) => (
                                <option key={name} value={name}>
                                    {name}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Item Name</label>
                        <input
                            type="text"
                            name="itemName"
                            value={formData.itemName}
                            onChange={handleChange}
                            placeholder="e.g. Black Wallet"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Date Found</label>
                        <input
                            type="date"
                            name="foundDate"
                            value={formData.foundDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {editingId && (
                        <div className="form-group full-width">
                            <label>Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                disabled={!isOrganization}
                                style={
                                    !isOrganization
                                        ? { backgroundColor: "#f3f4f6", cursor: "not-allowed" }
                                        : {}
                                }
                            >
                                <option value="PENDING">Pending</option>
                                <option value="COMPLETED">Completed</option>
                            </select>
                            {!isOrganization && (
                                <small style={{ color: "#6b7280", fontSize: "12px" }}>
                                    Only the organization can update the status.
                                </small>
                            )}
                        </div>
                    )}

                    <div className="form-group full-width">
                        <label>Location</label>
                        <input
                            type="text"
                            name="locationName"
                            value={formData.locationName}
                            onChange={handleChange}
                            placeholder="Enter location"
                            required
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Description</label>
                        <textarea
                            name="description"
                            rows="3"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Color, brand, or distinguishing details..."
                        />
                    </div>

                    <div className="form-group full-width">
                        <label>Upload Item Picture</label>
                        <label className="upload-box">
                            <span className="upload-title">
                                {formData.imageUrl
                                    ? `Selected: ${formData.imageUrl}`
                                    : "+ Click to Upload Picture"}
                            </span>
                            <span className="upload-sub">Supports JPG, PNG, JPEG</span>
                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleFileChange}
                                hidden
                            />
                        </label>
                    </div>
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="btn1"
                        onClick={editingId ? () => navigate("/") : handleCancelEdit}
                    >
                        Cancel
                    </button>
                    <button type="submit" className="btn2" disabled={submitting}>
                        {submitting ? "Saving..." : editingId ? "Update" : "Submit"}
                    </button>
                </div>
            </form>

            {/* Show Found Reports table only when NOT editing/updating */}
            {!editingId && (
                <div className="found-card" style={{ marginTop: "24px", overflowX: "auto" }}>
                    <h3>Found Reports</h3>
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "12px" }}>
                        <thead>
                            <tr style={{ textAlign: "left", borderBottom: "1px solid #e5e7eb" }}>
                                <th style={{ padding: "8px" }}>ID</th>
                                <th style={{ padding: "8px" }}>User ID</th>
                                <th style={{ padding: "8px" }}>Item</th>
                                <th style={{ padding: "8px" }}>Date</th>
                                <th style={{ padding: "8px" }}>Category</th>
                                <th style={{ padding: "8px" }}>Location</th>
                                <th style={{ padding: "8px" }}>Status</th>
                                <th style={{ padding: "8px" }}>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {foundReports.length === 0 ? (
                                <tr>
                                    <td colSpan="8" style={{ textAlign: "center", padding: "16px" }}>
                                        No found reports yet.
                                    </td>
                                </tr>
                            ) : (
                                foundReports.map((report) => (
                                    <tr
                                        key={report.foundReportId}
                                        style={{ borderBottom: "1px solid #f3f4f6" }}
                                    >
                                        <td style={{ padding: "8px" }}>{report.foundReportId}</td>
                                        <td style={{ padding: "8px" }}>{report.user?.userId ?? "-"}</td>
                                        <td style={{ padding: "8px" }}>{report.itemName}</td>
                                        <td style={{ padding: "8px" }}>{report.foundDate}</td>
                                        <td style={{ padding: "8px" }}>
                                            {report.category?.categoryName || "-"}
                                        </td>
                                        <td style={{ padding: "8px" }}>
                                            {report.location?.locationname || "-"}
                                        </td>
                                        <td style={{ padding: "8px" }}>{report.status || "PENDING"}</td>
                                        <td style={{ padding: "8px", display: "flex", gap: "8px" }}>
                                            <button type="button" onClick={() => handleEdit(report)}>
                                                Edit
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleDelete(report.foundReportId, report.itemName)
                                                }
                                                style={{ color: "#dc2626" }}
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
            )}
        </div>
    );
};

export default FoundForm;