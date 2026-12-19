import './ProfileHeader.css'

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
                <button className="btn">Logout</button>
            </ul>
        </div>
    )
}

const ProfileHeader=()=>{
    return(
        <div className="head">
            <Logo/>
            <Section/>
        </div>
    )
}

export default ProfileHeader