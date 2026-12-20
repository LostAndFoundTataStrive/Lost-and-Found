import { Link } from 'react-router-dom'
import './Header.css'

const Logo = () => {
    return (
        <div className="img">
            <Link to="/">
                <img src="/LAF logo.png" alt="" />
            </Link>
        </div>
    )
}

const Section = () => {
    return (
        <div className="list">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/lost">Lost Item</Link></li>
                <li><Link to="/found">Found Item</Link></li>
                <li><Link to="/notifications">Notification</Link></li>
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