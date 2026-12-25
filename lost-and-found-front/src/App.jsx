import FoundItem from './LAF/Page/FoundItem';
import Main from './LAF/Page/Main';
import Profile from './LAF/Page/Profile';
import OrganizationHome from './LAF/Page/OrganizationHome';

import { Route, Routes } from "react-router-dom";
<<<<<<< HEAD
import LostItem from './LAF/Page/LostItem.jsx';
import ViewPage from "./LAF/Component/ViewPage";
import Login from './LAF/Page/Login';
import Register from './LAF/Page/Register';
import Notification from './LAF/Component/Notification.jsx';
import OrganizationRegister from './LAF/Page/OrganizationRegister';

=======
import Login from "./LAF/Page/Login.jsx";
import Register from "./LAF/Page/Register.jsx";
import OrganizationRegister from "./LAF/Page/OrganizationRegister.jsx";
>>>>>>> a9570817a8a93d646809efff4928ffc2f78a56bd

const App = () => {
    return (
        <Routes>
<<<<<<< HEAD
            <Route path="/user" element={<Main />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/found" element={<FoundItem />} />
            <Route path="/lost" element={<LostItem />} />
            <Route path="/view" element={<ViewPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/organization-register" element={<OrganizationRegister />} />
            <Route path="/notifications" element={<Notification />} />
=======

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

>>>>>>> a9570817a8a93d646809efff4928ffc2f78a56bd
        </Routes>
    );
};

export default App;