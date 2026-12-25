import FoundItem from './LAF/Page/FoundItem';
import Main from './LAF/Page/Main';
import Profile from './LAF/Page/Profile';
import { Route, Routes } from "react-router-dom";
import LostItem from './LAF/Page/LostItem.jsx';
import ViewPage from "./LAF/Component/ViewPage";
import Login from './LAF/Page/Login';
import Register from './LAF/Page/Register';
import Notification from './LAF/Component/Notification.jsx';
import OrganizationRegister from './LAF/Page/OrganizationRegister';


const App = () => {
    return (
        <Routes>
            <Route path="/user" element={<Main />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/found" element={<FoundItem />} />
            <Route path="/lost" element={<LostItem />} />
            <Route path="/view" element={<ViewPage />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/organization-register" element={<OrganizationRegister />} />
            <Route path="/notifications" element={<Notification />} />
        </Routes>
    );
};

export default App;
