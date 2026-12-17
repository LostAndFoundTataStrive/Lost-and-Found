import './Card.css'

const Lost=()=>{
    return(
        <div className="lost">
            <p>My Lost Reports</p>
            <h1>0</h1>
        </div>
    )
}

const Found=()=>{
    return(
        <div className="found">
            <p>My Found Reports</p>
            <h1>0</h1>
        </div>
    )
}

const Claims=()=>{
    return(
        <div className="claims">
            <p>Active Claims</p>
            <h1>0</h1>
        </div>
    )
}

const Card=()=>{
    return(
        <div className="card">
            <Lost/>
            <Found/>
            <Claims/>
        </div>
    )
}

export default Card