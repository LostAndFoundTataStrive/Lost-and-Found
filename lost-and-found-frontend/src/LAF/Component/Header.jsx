import './Header.css'

const Logo=()=>{
    return(
        <div className="img">
            <img src="LAF logo.png" alt="" />
        </div>
    )
}

const Section=()=>{
    return(
        <div className="list">
            <ul>
                <a href="/"><li>Home</li></a>
                <a href="/"><li>Lost Item</li></a>
                <a href="/"><li>Found Item</li></a>
                <a href="/"><li>Notification</li></a>
                <a href="/"><li>Profile</li></a>
            </ul>
        </div>
    )
}

const Profile = () => {
    const savedProfile = JSON.parse(localStorage.getItem("laf_user_profile") || "null");
    const image = savedProfile?.profilePicture || null;
    const fullName = savedProfile?.fullName?.trim() || "";
    const initial = fullName ? fullName.charAt(0).toUpperCase() : "U";

    return (
        <a
            href="/profile"
            className="header-avatar"
            title={fullName ? `${fullName} - Go to Profile` : "Go to Profile"}
        >
            {image ? (
                <img src={image} alt={fullName || "Profile"} />
            ) : (
                <span>{initial}</span>
            )}
        </a>
    );
};

const Header=()=>{
    return(
        <div className="header">
            <Logo/>
            <Section/>
            <Profile/>
        </div>
    )
}
export default Header