// src/routes/AdminDashboardRoutes.jsx
import { Routes, Route } from "react-router-dom";
// import AdminDashboardLayout from "layout/AdminDashboardLayout";
// import Home from "../pages/Home";
// import People from "../pages/adminDashboard/people/People";
// import Customers from "../pages/adminDashboard/customers/Customers";
// import Vendors from "../pages/adminDashboard/venderos/Vendors";
// import Contacts from "../pages/adminDashboard/contact/Contacts";

import AdminDashboardLayout from "../layout/ AdminDashboardLayout"
import People from "../pages/adminDashboard/people/PeoplePage"



const AdminDashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<AdminDashboardLayout />}>
        {/* <Route path="/" element={<Home />} /> */}
        <Route path="/people" element={<People />} />
        {/* <Route path="/customers" element={<Customers />} />
        <Route path="/vendors" element={<Vendors />} />
        <Route path="/contacts" element={<Contacts />} /> */}
      </Route>
    </Routes>
  );
};

export default AdminDashboardRoutes;
