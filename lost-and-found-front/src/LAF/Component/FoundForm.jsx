import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./FoundForm.css";
import { addNotification } from "./Notify";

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
    const [editingId, setEditingId] = useState(null);
    const [error, setError] = useState("");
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

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");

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
                        : passedEditItem?.status || "PENDING"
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

            addNotification({
                userId: userId,
                organizationId: orgId,
                title: isUpdating ? "Found Report Updated" : "Found Report Submitted",
                message: isUpdating
                    ? `Your found item report for "${formData.itemName}" has been updated.`
                    : `Your found item report for "${formData.itemName}" has been submitted successfully.`,
                type: isUpdating ? "UPDATE" : "FOUND"
            });

            alert(
                isUpdating
                    ? "Found item updated successfully!"
                    : "Found item submitted successfully!"
            );
            window.dispatchEvent(new Event("laf_data_updated"));
            navigate("/user");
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
                    <button type="button" className="btn1" onClick={() => navigate("/user")}>
                        Cancel
                    </button>
                    <button type="submit" className="btn2" disabled={submitting}>
                        {submitting ? "Saving..." : editingId ? "Update" : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FoundForm;