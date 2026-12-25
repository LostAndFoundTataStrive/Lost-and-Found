import { useEffect, useState } from "react";
import Header from "./Header";
import "./Notification.css";

const Notification = () => {
    const [notifications, setNotifications] = useState([]);

    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const loggedInUserId = savedProfile?.userId ? Number(savedProfile.userId) : null;

    const loadNotifications = () => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const userOnly = all.filter((n) => Number(n.userId) === loggedInUserId);
        setNotifications(userOnly);
    };

    useEffect(() => {
        loadNotifications();
        window.addEventListener("laf_data_updated", loadNotifications);
        return () => window.removeEventListener("laf_data_updated", loadNotifications);
    }, []);

    const markAsRead = (id) => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const updated = all.map((n) => (n.id === id ? { ...n, isRead: true } : n));
        localStorage.setItem("laf_notifications", JSON.stringify(updated));
        loadNotifications();
        window.dispatchEvent(new Event("laf_data_updated"));
    };

    const markAllAsRead = () => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const updated = all.map((n) =>
            Number(n.userId) === loggedInUserId ? { ...n, isRead: true } : n
        );
        localStorage.setItem("laf_notifications", JSON.stringify(updated));
        loadNotifications();
        window.dispatchEvent(new Event("laf_data_updated"));
    };

    const clearAll = () => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const remaining = all.filter((n) => Number(n.userId) !== loggedInUserId);
        localStorage.setItem("laf_notifications", JSON.stringify(remaining));
        loadNotifications();
        window.dispatchEvent(new Event("laf_data_updated"));
    };

    return (
        <>
            <Header />
            <div className="notification-page">
                <div className="notification-container">
                    <div className="notification-header">
                        <div>
                            <h2>Notifications</h2>
                            <p className="notification-subtitle">
                                Updates for your lost and found reports
                            </p>
                        </div>

                        {notifications.length > 0 && (
                            <div className="notification-actions">
                                <button type="button" onClick={markAllAsRead}>
                                    Mark all as read
                                </button>
                                <button type="button" className="clear-btn" onClick={clearAll}>
                                    Clear all
                                </button>
                            </div>
                        )}
                    </div>

                    {notifications.length === 0 ? (
                        <div className="no-notifications-card">
                            <span className="notif-empty-icon">🔔</span>
                            <h3>No notifications yet</h3>
                            <p>
                                When you submit a lost or found report, or when your organization
                                updates an item, it will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="notification-list">
                            {notifications.map((n) => (
                                <div
                                    key={n.id}
                                    className={`notification-card ${n.isRead ? "read" : "unread"}`}
                                >
                                    <div className="notification-body">
                                        <div className="notification-title-row">
                                            <h4>{n.title}</h4>
                                            <span className={`notif-badge ${n.type?.toLowerCase()}`}>
                                                {n.type}
                                            </span>
                                        </div>
                                        <p>{n.message}</p>
                                        <span className="notification-time">
                                            {new Date(n.createdAt).toLocaleString()}
                                        </span>
                                    </div>

                                    {!n.isRead && (
                                        <button
                                            type="button"
                                            className="mark-read-btn"
                                            onClick={() => markAsRead(n.id)}
                                        >
                                            Mark read
                                        </button>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

export default Notification;