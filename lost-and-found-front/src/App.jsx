import FoundItem from './LAF/Page/FoundItem';
import Main from './LAF/Page/Main';
import Profile from './LAF/Page/Profile';
import OrganizationHome from './LAF/Page/OrganizationHome';
import { Navigate, Route, Routes } from "react-router-dom";
import LostItem from './LAF/Page/LostItem.jsx';
import ViewPage from "./LAF/Component/ViewPage";
import Login from './LAF/Page/Login';
import Register from './LAF/Page/Register';
import Notification from './LAF/Component/Notification.jsx';
import OrganizationRegister from './LAF/Page/OrganizationRegister';
import OrganizationUserInfo from './LAF/Component/OrganizationUserInfo.jsx';
import OrganizationView from './LAF/Component/OrganizationView.jsx';
import OrganizationProfile from './LAF/Component/OrganizationProfile.jsx';

const App = () => {
    return (
        <Routes>
            {/* Default route: redirect "/" to "/login" */}
            <Route path="/" element={<Navigate to="/login" replace />} />

            <Route path="/user" element={<Main />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/found" element={<FoundItem />} />
            <Route path="/lost" element={<LostItem />} />
            <Route path="/view" element={<ViewPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/organization-register" element={<OrganizationRegister />} />
            <Route path="/notifications" element={<Notification />} />
            <Route path="/organization" element={<OrganizationHome />} />
            <Route path="/organization-users" element={<OrganizationUserInfo />} />
            <Route path="/organization-view" element={<OrganizationView />} />
            <Route path="/organization-profile" element={<OrganizationProfile />} />

            {/* Catch-all: redirect unknown URLs to "/login" */}
            <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
    );
};

export default App;