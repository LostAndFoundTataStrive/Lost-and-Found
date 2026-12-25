export const addNotification = ({ userId, organizationId, title, message, type }) => {
    const existing = JSON.parse(localStorage.getItem("laf_notifications") || "[]");

    const newNotification = {
        id: Date.now(),
        userId: Number(userId),
        organizationId: organizationId ? Number(organizationId) : null,
        title,
        message,
        type, // "LOST", "FOUND", or "UPDATE"
        isRead: false,
        createdAt: new Date().toISOString()
    };

    const updated = [newNotification, ...existing];
    localStorage.setItem("laf_notifications", JSON.stringify(updated));

    // Notify Navbar / Notification page to refresh immediately
    window.dispatchEvent(new Event("laf_data_updated"));
};