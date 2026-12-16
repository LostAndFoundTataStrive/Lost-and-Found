import './Banner.css'

const Title=()=>{
    return(
        <div className="top">
            <p>Recover What's Lost,<br/>
                Return What's Found
            </p>
            
        </div>
    )
}

const Button=()=>{
    return(
        <div className="btn">
            <button>+ Report Lost Item</button>
            <button>+ Report Found Item</button>
        </div>
    )
}

const Banner=()=>{
    return(
        <div className="banner">
            <Title/>
            <Button/>
        </div>
    )
}

export default Banner