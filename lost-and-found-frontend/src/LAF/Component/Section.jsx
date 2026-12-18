import './Section.css'

const Title=()=>{
    return(
        <div className="left">
            <h3>Recent Lost & Found Items</h3>
        </div>
    )
}

const Search=()=>{
    return(
        <div className="search">
            <input type="text" placeholder="Search by item or location..." />
            <button>🔍</button>
        </div>
    )
}

const View=()=>{
    return(
        <div className="view">
            <a href="/">View All</a>
        </div>
    )
}

const Table=()=>{
    return(
        <div className="table">
            <ul className="list">
                <li>Item ID</li>
                <li>Item Name</li>
                <li>Date</li>
                <li>Category</li>
                <li>Location</li>
                <li>Lost/Found</li>
                <li>Status</li>
            </ul>
        </div>
    )
}

const Section=()=>{
    return(
        <div className="section">
            <Title/>
            <Search/>
            <View/>
            <Table/>
        </div>
    )
}

export default Section