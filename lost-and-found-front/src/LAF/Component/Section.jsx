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
        <div className="table-wrapper">
            <table className="list-table">
                <thead>
                    <tr>
                        <th>Item ID</th>
                        <th>Item Name</th>
                        <th>Date</th>
                        <th>Category</th>
                        <th>Location</th>
                        <th>Lost/Found</th>
                        <th>Status</th>
                    </tr>
                </thead>
                <tbody>
                    
                </tbody>
            </table>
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