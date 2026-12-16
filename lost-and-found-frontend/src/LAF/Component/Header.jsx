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

const Header=()=>{
    return(
        <div className="header">
            <Logo/>
            <Section/>
        </div>
    )
}
export default Header