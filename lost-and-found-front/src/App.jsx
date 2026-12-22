import FoundItem from './LAF/Page/FoundItem';
import Main from './LAF/Page/Main';
import Profile from './LAF/Page/Profile';
import { Route, Routes } from "react-router-dom"
import LostItem from './LAF/Page/LostItem.jsx'
import ViewPage from "./LAF/Component/ViewPage";

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Main />} />
      <Route path="/profile" element={<Profile />} />
      <Route path="/found" element={<FoundItem />} />
      <Route path="/lost" element={<LostItem />} />
      <Route path="/view" element={<ViewPage />} />
    </Routes>
  )
}

export default App