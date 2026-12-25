import FoundItem from './LAF/Page/FoundItem';
import Main from './LAF/Page/Main';
import Profile from './LAF/Page/Profile';
import OrganizationHome from './LAF/Page/OrganizationHome';

import { Route, Routes } from "react-router-dom";
import Login from "./LAF/Page/Login.jsx";
import Register from "./LAF/Page/Register.jsx";
import OrganizationRegister from "./LAF/Page/OrganizationRegister.jsx";

const App = () => {
    return (
        <Routes>

            {/* First page - Login */}
            <Route path="/" element={<Login />} />
            <Route path="/" element={<Register/>}/>
            <Route path="/" element={<OrganizationRegister/>}/>

            {/* User pages */}
            <Route path="/profile" element={<Profile />} />
            <Route path="/found" element={<FoundItem />} />

            {/* Organization page */}
            <Route
                path="/organization-home"
                element={<OrganizationHome />}
            />

        </Routes>
    );
};

export default App;