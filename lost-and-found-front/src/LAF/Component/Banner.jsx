import './Banner.css'
import { useNavigate } from "react-router-dom";

const Title=()=>{
    return(
        <div className="top">
            <p>Recover What's Lost<br/>
                Return What's Found!
            </p>
            
        </div>
    )
}

const Button = () => {
    const navigate = useNavigate();

    return (
        <div className="btn">
            <button onClick={() => navigate("/lost")}>+ Report Lost Item</button>
            <button onClick={() => navigate("/found")}>+ Report Found Item</button>
        </div>
    );
};

const Banner=()=>{
    return(
        <div className="banner">
            <Title/>
            <Button/>
        </div>
    )
}

export default Banner