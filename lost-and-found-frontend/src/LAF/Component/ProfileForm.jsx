import './ProfileForm.css'

const ProfileForm=()=>{
    return(
        <div className="form">
            <h2 className="title">User Profile</h2>
            <section className="section">
                <label>User Id:</label>
                <input type="number" placeholder="Enter User ID"/>
                <label>Organization Id:</label>
                <input type="number" placeholder="Enter Organization ID"/>
                <label>Full Name:</label>
                <input type="text" placeholder="Enter Full Name"/>
                <label>Email:</label>
                <input type="email" placeholder="Enter Email Address"/>
                <label>Membership ID:</label>
                <input type="number" placeholder="Enter Membership ID"/>
                <label>Mobile Number:</label>
                <input type="text" placeholder="Enter Mobile Number"/>
                <label>Profile Picture:</label>
                <input type="file" accept="image/*"/>
                <button className="btn">Submit</button>
            </section>
        </div>
    )
}

export default ProfileForm