import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import Home from "../pages/Home";
import MainLayout from "../layout/MainLayout";

const AppRoutes = () => {
  const userType = ""
  return (
    <Router>
      <Routes>
       <Route element={<MainLayout userType={userType} />}>
        <Route path="/" element={<Home />} />
      </Route>
        <Route path="/login" element={<Login />} />
      </Routes>
    </Router>
  );
};

export default AppRoutes;
