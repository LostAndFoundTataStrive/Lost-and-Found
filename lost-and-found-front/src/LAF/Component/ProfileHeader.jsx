import { Link } from "react-router-dom";
import "./ProfileHeader.css";

const Logo = () => {
    return (
        <div className="img">
            <Link to="/user">
                <img src="/LAF logo.png" alt="LAF Logo" />
            </Link>
        </div>
    );
};

const Section = () => {
    return (
        <div className="list">
            <ul>
                <li><Link to="/user">Home</Link></li>
                <li><Link to="/login"><button className="btn">Logout</button></Link></li>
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