import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import './Header.css'

const Logo = () => {
    return (
        <div className="img">
            <Link to="/user">
                <img src="/LAF logo.png" alt="" />
            </Link>
        </div>
    )
}

const Section = () => {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const [showPopup, setShowPopup] = useState(false);

    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const loggedInUserId = savedProfile?.userId ? Number(savedProfile.userId) : null;

    const loadNotifications = () => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const userOnly = all.filter((n) => Number(n.userId) === loggedInUserId);
        setNotifications(userOnly);
        setUnreadCount(userOnly.filter((n) => !n.isRead).length);
    };

    useEffect(() => {
        loadNotifications();
        window.addEventListener("laf_data_updated", loadNotifications);
        return () => window.removeEventListener("laf_data_updated", loadNotifications);
    }, []);

    const handleMarkRead = (id) => {
        const all = JSON.parse(localStorage.getItem("laf_notifications") || "[]");
        const updated = all.map((n) => (n.id === id ? { ...n, isRead: true } : n));
        localStorage.setItem("laf_notifications", JSON.stringify(updated));
        loadNotifications();
        window.dispatchEvent(new Event("laf_data_updated"));
    };

    return (
        <div className="list">
            <ul>
                <li><Link to="/user">Home</Link></li>
                <li><Link to="/lost">Lost Item</Link></li>
                <li><Link to="/found">Found Item</Link></li>
                <li className="notif-wrapper">
                    <span
                        className="notif-link"
                        onClick={() => setShowPopup((prev) => !prev)}
                    >
                        Notification
                        {unreadCount > 0 && (
                            <span className="notif-count-badge">{unreadCount}</span>
                        )}
                    </span>

                    {showPopup && (
                        <div className="notif-popup">
                            <div className="notif-popup-header">
                                <span>Notifications ({unreadCount})</span>
                                <Link
                                    to="/notifications"
                                    onClick={() => setShowPopup(false)}
                                >
                                    View All
                                </Link>
                            </div>

                            {notifications.length === 0 ? (
                                <p className="notif-popup-empty">No notifications yet.</p>
                            ) : (
                                <div className="notif-popup-list">
                                    {notifications.slice(0, 5).map((n) => (
                                        <div
                                            key={n.id}
                                            className={`notif-popup-item ${
                                                n.isRead ? "read" : "unread"
                                            }`}
                                            onClick={() => {
                                                if (!n.isRead) handleMarkRead(n.id);
                                                setShowPopup(false);
                                                navigate("/notifications");
                                            }}
                                        >
                                            <div className="notif-popup-title">{n.title}</div>
                                            <div className="notif-popup-msg">{n.message}</div>
                                            <div className="notif-popup-time">
                                                {new Date(n.createdAt).toLocaleString()}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                </li>
            </ul>
        </div>
    )
}

const Profile = () => {
    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const rawImage = savedProfile?.profilePicture || null;
    const isValidImage =
        rawImage && (rawImage.startsWith("data:image/") || rawImage.startsWith("http") || rawImage.startsWith("/"));
    const fullName = savedProfile?.fullName?.trim() || "";
    const initial = fullName ? fullName.charAt(0).toUpperCase() : "U";

    return (
        <Link
            to="/profile"
            className="header-avatar"
            title={fullName ? `${fullName} - Go to Profile` : "Go to Profile"}
        >
            {isValidImage ? (
                <img src={rawImage} alt={fullName || "Profile"} />
            ) : (
                <span>{initial}</span>
            )}
        </Link>
    );
};

const Header = () => {
    return (
        <div className="header">
            <Logo />
            <div className="header-right">
                <Section />
                <Profile />
            </div>
        </div>
    )
}
export default Header