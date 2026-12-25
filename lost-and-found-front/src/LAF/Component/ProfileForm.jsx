import { useEffect, useState } from "react";
import "./ProfileForm.css";

const EMPTY_FORM = {
    userId: "",
    organizationId: "",
    fullName: "",
    email: "",
    userpPassword: "",
    membershipId: "",
    userRole: "USER",
    mobileNumber: "",
    profilePicture: ""
};

const ProfileForm = () => {
    const [formData, setFormData] = useState(EMPTY_FORM);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Avatar preview helpers
    const isValidImage =
        formData.profilePicture &&
        (formData.profilePicture.startsWith("data:image/") ||
            formData.profilePicture.startsWith("http") ||
            formData.profilePicture.startsWith("/"));

    const initial = formData.fullName?.trim()
        ? formData.fullName.trim().charAt(0).toUpperCase()
        : "U";

    // FETCH: Load from localStorage and sync latest details from MySQL
    const fetchUserProfile = async () => {
        const saved = localStorage.getItem("laf_user_profile");
        if (!saved) return;

        try {
            const parsed = JSON.parse(saved);
            setFormData((prev) => ({
                ...prev,
                userId: parsed.userId || "",
                organizationId: parsed.organizationId || "",
                fullName: parsed.fullName || "",
                email: parsed.email || "",
                userpPassword: parsed.userpPassword || "",
                membershipId: parsed.membershipId || "",
                userRole: parsed.userRole || "USER",
                mobileNumber: parsed.mobileNumber || "",
                profilePicture: parsed.profilePicture || ""
            }));

            if (!parsed.userId) return;

            const res = await fetch("http://localhost:8080/user/fetch");
            if (!res.ok) return;

            const users = await res.json();
            const dbUser = (Array.isArray(users) ? users : []).find(
                (u) => Number(u.userId) === Number(parsed.userId)
            );

            if (dbUser) {
                const syncedProfile = {
                    userId: dbUser.userId,
                    organizationId: dbUser.organization?.organizationid || parsed.organizationId || "",
                    fullName: dbUser.userFullName || "",
                    email: dbUser.userEmail || "",
                    userpPassword: dbUser.userpPassword || "",
                    membershipId: dbUser.userMembershipId || "",
                    userRole: dbUser.userRole || "USER",
                    mobileNumber: parsed.mobileNumber || "",
                    profilePicture: parsed.profilePicture || ""
                };
                setFormData(syncedProfile);
                localStorage.setItem("laf_user_profile", JSON.stringify(syncedProfile));
            }
        } catch (err) {
            console.error("Error fetching user profile:", err);
        }
    };

    useEffect(() => {
        fetchUserProfile();
    }, []);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        const file = e.target.files?.[0];
        if (!file) {
            setFormData((prev) => ({ ...prev, profilePicture: "" }));
            return;
        }

        const reader = new FileReader();
        reader.onloadend = () => {
            setFormData((prev) => ({ ...prev, profilePicture: reader.result }));
        };
        reader.readAsDataURL(file);
    };

    // INSERT / UPDATE
    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSuccess("");

        if (!formData.organizationId.toString().trim()) {
            setError("Please enter your Organization ID.");
            return;
        }

        if (!formData.fullName.trim() || !formData.email.trim()) {
            setError("Full Name and Email are required.");
            return;
        }

        setSubmitting(true);

        const isUpdating = Boolean(formData.userId);

        const payload = {
            ...(isUpdating ? { userId: Number(formData.userId) } : {}),
            organization: { organizationid: Number(formData.organizationId) },
            userFullName: formData.fullName.trim(),
            userEmail: formData.email.trim(),
            userpPassword: formData.userpPassword,
            userMembershipId: formData.membershipId.trim(),
            userRole: formData.userRole || "USER",
            userVerificationStatus: "VERIFIED",
            userCreatedAt: new Date().toISOString().split("T")[0]
        };

        const url = isUpdating
            ? `http://localhost:8080/user/update/${formData.userId}`
            : "http://localhost:8080/user/insert";

        const method = isUpdating ? "PUT" : "POST";

        try {
            const res = await fetch(url, {
                method,
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(payload)
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to ${isUpdating ? "update" : "save"} profile (${res.status}): ${msg}`);
                setSubmitting(false);
                return;
            }

            const savedUser = await res.json();
            const updatedProfile = {
                userId: savedUser.userId || formData.userId,
                organizationId: savedUser.organization?.organizationid || Number(formData.organizationId),
                fullName: savedUser.userFullName || formData.fullName.trim(),
                email: savedUser.userEmail || formData.email.trim(),
                userpPassword: savedUser.userpPassword || formData.userpPassword,
                membershipId: savedUser.userMembershipId || formData.membershipId.trim(),
                userRole: savedUser.userRole || formData.userRole || "USER",
                mobileNumber: formData.mobileNumber,
                profilePicture: formData.profilePicture
            };

            setFormData(updatedProfile);
            localStorage.setItem("laf_user_profile", JSON.stringify(updatedProfile));

            alert(
                isUpdating
                    ? `Profile updated successfully! User ID: ${updatedProfile.userId}`
                    : `Registered successfully! Your User ID is ${updatedProfile.userId}`
            );

            setSuccess(
                isUpdating
                    ? `Profile updated successfully! User ID: ${updatedProfile.userId}`
                    : `Registered successfully! Your User ID is ${updatedProfile.userId}`
            );
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setSubmitting(false);
        }
    };

    // DELETE: Delete all user records (notifications, claims, lost, found) then delete the user profile
    const handleDelete = async () => {
        if (!formData.userId) return;
        if (
            !window.confirm(
                `Are you sure you want to delete User ID ${formData.userId} and ALL associated records? This cannot be undone.`
            )
        ) {
            return;
        }

        setError("");
        setSuccess("");
        setSubmitting(true);

        const targetUserId = Number(formData.userId);

        // Helper: fetch a resource, filter rows owned by this user, and DELETE each row
        const deleteUserRecords = async (resource, idField, getOwnerId) => {
            try {
                const res = await fetch(`http://localhost:8080/${resource}/fetch`);
                if (!res.ok) return;

                const data = await res.json();
                const userRows = (Array.isArray(data) ? data : []).filter(
                    (row) => Number(getOwnerId(row)) === targetUserId
                );

                await Promise.all(
                    userRows.map((row) =>
                        fetch(`http://localhost:8080/${resource}/delete/${row[idField]}`, {
                            method: "DELETE"
                        })
                    )
                );
            } catch (err) {
                console.warn(`Skipping ${resource}:`, err);
            }
        };

        try {
            // 1. Delete child records first (Notifications & Claims)
            await deleteUserRecords("notification", "notificationId", (n) => n.user?.userId);
            await deleteUserRecords("claims", "claimId", (c) => c.user?.userId);

            // 2. Delete Lost & Found reports belonging to this user
            await deleteUserRecords("lost", "lostReportId", (l) => l.user?.userId);
            await deleteUserRecords("foundReports", "foundReportId", (f) => f.user?.userId);

            // 3. Now delete the User profile itself
            const res = await fetch(`http://localhost:8080/user/delete/${targetUserId}`, {
                method: "DELETE"
            });

            if (!res.ok) {
                const msg = await res.text();
                setError(`Failed to delete profile (${res.status}): ${msg}`);
                setSubmitting(false);
                return;
            }

            localStorage.removeItem("laf_user_profile");
            setFormData(EMPTY_FORM);
            window.dispatchEvent(new Event("laf_data_updated"));
            alert("Profile and all associated records deleted successfully!");
            setSuccess("Profile and all associated records deleted successfully.");
        } catch (err) {
            console.error("Network error:", err);
            setError("Cannot reach Spring Boot backend on http://localhost:8080");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="form">
            <div className="profile-title-wrapper">
                <div className="profile-avatar">
                    {isValidImage ? (
                        <img src={formData.profilePicture} alt={formData.fullName || "Profile"} />
                    ) : (
                        <span>{initial}</span>
                    )}
                </div>
                <h2 className="title">User Profile</h2>
            </div>

            {error && <p style={{ color: "red", marginBottom: "10px" }}>{error}</p>}
            {success && <p style={{ color: "green", marginBottom: "10px" }}>{success}</p>}

            <form className="section" onSubmit={handleSubmit}>
                <label>User Id:</label>
                <input
                    type="text"
                    name="userId"
                    value={formData.userId}
                    placeholder="Auto-generated after registration"
                    readOnly
                    style={{ backgroundColor: "#f3f4f6", cursor: "not-allowed" }}
                />

                <label>Organization Id:</label>
                <input
                    type="number"
                    name="organizationId"
                    placeholder="Enter your Organization ID"
                    value={formData.organizationId}
                    onChange={handleChange}
                    required
                />

                <label>Full Name:</label>
                <input
                    type="text"
                    name="fullName"
                    placeholder="Enter Full Name"
                    value={formData.fullName}
                    onChange={handleChange}
                    required
                />

                <label>Email:</label>
                <input
                    type="email"
                    name="email"
                    placeholder="Enter Email Address"
                    value={formData.email}
                    onChange={handleChange}
                    required
                />

                <label>Membership ID:</label>
                <input
                    type="text"
                    name="membershipId"
                    placeholder="Enter Membership ID"
                    value={formData.membershipId}
                    onChange={handleChange}
                />

                <label>Mobile Number:</label>
                <input
                    type="text"
                    name="mobileNumber"
                    placeholder="Enter Mobile Number"
                    value={formData.mobileNumber}
                    onChange={handleChange}
                />

                <label>Profile Picture:</label>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                />

                <div style={{ display: "flex", gap: "10px" }}>
                    <button className="btn" type="submit" disabled={submitting}>
                        {submitting ? "Saving..." : formData.userId ? "Update Profile" : "Submit"}
                    </button>

                    {formData.userId && (
                        <button
                            className="btn"
                            type="button"
                            onClick={handleDelete}
                            disabled={submitting}
                            style={{ backgroundColor: "#e54832" }}
                        >
                            Delete Profile
                        </button>
                    )}
                </div>
            </form>
        </div>
    );
};

export default ProfileForm;