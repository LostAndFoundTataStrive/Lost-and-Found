import { Link } from "react-router-dom";
import "./ProfileHeader.css";

const Logo = () => {
    return (
        <div className="img">
            <Link to="/">
                <img src="/LAF logo.png" alt="LAF Logo" />
            </Link>
        </div>
    );
};

const Section = () => {
    return (
        <div className="list">
            <ul>
                <li><Link to="/">Home</Link></li>
                <li><button className="btn">Logout</button></li>
            </ul>
        </div>
    );
};

const ProfileHeader = () => {
    return (
        <div className="head">
            <Logo />
            <Section />
        </div>
    );
};

export default ProfileHeader;