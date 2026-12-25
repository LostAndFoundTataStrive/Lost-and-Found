import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./LostForm.css";
import { addNotification } from "./Notify";

// Default Categories
const DEFAULT_CATEGORIES = [
    {
        categoryName: "Electronics",
        categoryDescription: "Phones, laptops, chargers, headphones, and gadgets"
    },
    {
        categoryName: "Wallets & Purses",
        categoryDescription: "Wallets, purses, credit cards, and cash holders"
    },
    {
        categoryName: "Keys",
        categoryDescription: "Room keys, bike keys, car keys, and keychains"
    },
    {
        categoryName: "Bags & Luggage",
        categoryDescription: "Backpacks, handbags, laptop bags, and suitcases"
    },
    {
        categoryName: "ID Cards & Documents",
        categoryDescription: "College IDs, Aadhar, PAN, driving license, and folders"
    },
    {
        categoryName: "Books & Stationery",
        categoryDescription: "Textbooks, notebooks, pens, and calculators"
    },
    {
        categoryName: "Clothing & Accessories",
        categoryDescription: "Jackets, caps, watches, glasses, and jewelry"
    },
    {
        categoryName: "Other",
        categoryDescription: "Any other miscellaneous lost or found items"
    }
];

const EMPTY_FORM = {
    categoryName: "",
    itemName: "",
    lostDate: "",
    locationName: "",
    description: "",
    imageUrl: ""
};

const LostForm = () => {
    const navigate = useNavigate();
    const routerLocation = useLocation();
    const editItem = routerLocation.state?.editItem || null;
    const isEditing = Boolean(editItem?.lostReportId);

    const [categories, setCategories] = useState([]);
    const [locations, setLocations] = useState([]);

    const [currentUser, setCurrentUser] = useState({
        userId: "",
        organizationId: ""
    });

    const [formData, setFormData] = useState(EMPTY_FORM);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [submitting, setSubmitting] = useState(false);

    // Pre-fill form when opened from "Update" button
    useEffect(() => {
        if (editItem) {
            setFormData({
                categoryName: editItem.category?.categoryName || "",
                itemName: editItem.itemName || "",
                lostDate: editItem.lostDate ? String(editItem.lostDate).split("T")[0] : "",
                locationName: editItem.location?.locationname || "",
                description: editItem.description || "",
                imageUrl: editItem.imageUrl || ""
            });
        } else {
            setFormData(EMPTY_FORM);
        }
    }, [editItem]);

    // Fetch user profile, categories and locations
    useEffect(() => {
        const saved = localStorage.getItem("laf_user_profile");

        if (saved) {
            try {
                const parsed = JSON.parse(saved);

                setCurrentUser({
                    userId: parsed?.userId || "",
                    organizationId: parsed?.organizationId || ""
                });
            } catch (err) {
                console.error("Error parsing user profile:", err);
            }
        }

        // Fetch categories
        fetch("http://localhost:8080/categories/fetch")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch categories");
                }
                return res.json();
            })
            .then((data) => {
                setCategories(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                console.error("Error loading categories:", err);
            });

        // Fetch locations
        fetch("http://localhost:8080/location/fetch")
            .then((res) => {
                if (!res.ok) {
                    throw new Error("Failed to fetch locations");
                }
                return res.json();
            })
            .then((data) => {
                setLocations(Array.isArray(data) ? data : []);
            })
            .catch((err) => {
                console.error("Error loading locations:", err);
            });
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    // Handle image upload
    const handleFileChange = (e) => {
        const file = e.target.files[0];

        if (!file) return;

        setFormData((prev) => ({
            ...prev,
            imageUrl: file.name
        }));
    };

    // Category dropdown names
    const dropdownCategoryNames = Array.from(
        new Set([
            ...categories.map((cat) => cat.categoryName).filter(Boolean),
            ...DEFAULT_CATEGORIES.map((cat) => cat.categoryName)
        ])
    );

    // Submit / Update Lost Report
    const handleSubmit = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        const userId = Number(editItem?.user?.userId || currentUser.userId);
        const orgId = Number(
            editItem?.organization?.organizationid || currentUser.organizationId || 1
        );

        if (!userId) {
            setError("No User ID found. Please register your profile first.");
            return;
        }

        setSubmitting(true);

        try {
            const selectedCategoryName = formData.categoryName.trim();
            const typedLocation = formData.locationName.trim();

            // Find existing category
            let categoryObj = categories.find(
                (cat) =>
                    cat.categoryName?.toLowerCase() ===
                    selectedCategoryName.toLowerCase()
            );

            let categoryId = categoryObj?.categoryId;

            // Insert category if it does not exist
            if (!categoryId) {
                const defaultCat = DEFAULT_CATEGORIES.find(
                    (c) =>
                        c.categoryName.toLowerCase() ===
                        selectedCategoryName.toLowerCase()
                );

                const catRes = await fetch("http://localhost:8080/categories/insert", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        categoryName: selectedCategoryName,
                        categoryDescription:
                            defaultCat?.categoryDescription || selectedCategoryName
                    })
                });

                if (!catRes.ok) {
                    const catErr = await catRes.text();
                    setError(`Failed to save category (${catRes.status}): ${catErr}`);
                    return;
                }

                const newCategory = await catRes.json();
                categoryId = newCategory.categoryId;
                setCategories((prev) => [...prev, newCategory]);
            }

            // Find existing location
            let locationObj = locations.find(
                (loc) =>
                    loc.locationname?.toLowerCase() === typedLocation.toLowerCase()
            );

            let locationId = locationObj?.locationid;

            // Insert location if it does not exist
            if (!locationId) {
                const locRes = await fetch("http://localhost:8080/location/insert", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        organization: {
                            organizationid: orgId
                        },
                        locationname: typedLocation,
                        locationdescription: formData.description || typedLocation
                    })
                });

                if (!locRes.ok) {
                    const locErr = await locRes.text();
                    setError(`Failed to save location (${locRes.status}): ${locErr}`);
                    return;
                }

                const newLocation = await locRes.json();
                locationId = newLocation.locationid;
                setLocations((prev) => [...prev, newLocation]);
            }

            // Lost Report Payload
            const payload = {
                user: {
                    userId: userId
                },
                organization: {
                    organizationid: orgId
                },
                category: {
                    categoryId: Number(categoryId)
                },
                location: {
                    locationid: Number(locationId)
                },
                itemName: formData.itemName,
                lostDate: formData.lostDate,
                description: formData.description,
                imageUrl: formData.imageUrl,
                status: isEditing ? editItem.status || "PENDING" : "PENDING"
            };

            console.log("Lost Report Payload:", payload);

            const url = isEditing
                ? `http://localhost:8080/lost/update/${editItem.lostReportId}`
                : "http://localhost:8080/lost/insert";

            const method = isEditing ? "PUT" : "POST";

            const response = await fetch(url, {
                method,
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                const message = await response.text();
                setError(
                    `Failed to ${isEditing ? "update" : "submit"} report (${response.status}): ${message}`
                );
                return;
            }

            addNotification({
                userId: userId,
                organizationId: orgId,
                title: isEditing ? "Lost Report Updated" : "Lost Report Submitted",
                message: isEditing
                    ? `Your lost item report for "${formData.itemName}" has been updated.`
                    : `Your lost item report for "${formData.itemName}" has been submitted successfully.`,
                type: isEditing ? "UPDATE" : "LOST"
            });

            alert(
                isEditing
                    ? "Lost item report updated successfully!"
                    : "Lost item report submitted successfully!"
            );

            window.dispatchEvent(new Event("laf_data_updated"));
            setFormData(EMPTY_FORM);
            navigate("/user");
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot connect to Spring Boot backend on http://localhost:8080");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="lost-form">
            <form className="lost-card" onSubmit={handleSubmit}>
                <h2>{isEditing ? "Update Lost Item Report" : "Lost Item Report"}</h2>

                <p className="subtitle">
                    {isEditing
                        ? "Edit the details of your lost item report below."
                        : "Fill in the details of the item you lost so it can be found."}
                </p>

                {/* Error Message */}
                {error && <p className="lost-error">{error}</p>}

                {/* Success Message */}
                {success && (
                    <p
                        style={{
                            color: "#16a34a",
                            textAlign: "center",
                            marginBottom: "20px"
                        }}
                    >
                        {success}
                    </p>
                )}

                <div className="lost-grid">
                    {/* Category */}
                    <div className="lost-group">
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

                    {/* Item Name */}
                    <div className="lost-group">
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

                    {/* Date Lost */}
                    <div className="lost-group">
                        <label>Date Lost</label>

                        <input
                            type="date"
                            name="lostDate"
                            value={formData.lostDate}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    {/* Location - Text Input */}
                    <div className="lost-group">
                        <label>Location</label>

                        <input
                            type="text"
                            name="locationName"
                            value={formData.locationName}
                            onChange={handleChange}
                            placeholder="e.g. Cafeteria"
                            required
                        />
                    </div>

                    {/* Description */}
                    <div className="lost-group full-width">
                        <label>Description</label>

                        <textarea
                            name="description"
                            rows="4"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Color, brand, or distinguishing details..."
                        />
                    </div>

                    {/* Upload Item Picture */}
                    <div className="lost-group full-width">
                        <label>Upload Item Picture</label>

                        <label className="lost-upload">
                            <span className="upload-title">
                                {formData.imageUrl
                                    ? `Selected: ${formData.imageUrl}`
                                    : "+ Click to Upload Picture"}
                            </span>

                            <span className="upload-sub">
                                Supports JPG, PNG, JPEG
                            </span>

                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png"
                                onChange={handleFileChange}
                                hidden
                            />
                        </label>
                    </div>
                </div>

                {/* Form Buttons */}
                <div className="lost-actions">
                    <button
                        type="button"
                        className="lost-cancel"
                        onClick={() => navigate("/user")}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="lost-submit"
                        disabled={submitting}
                    >
                        {submitting
                            ? isEditing
                                ? "Updating..."
                                : "Submitting..."
                            : isEditing
                                ? "Update"
                                : "Submit"}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default LostForm;