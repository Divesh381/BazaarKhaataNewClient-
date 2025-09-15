// src/layouts/DashboardLayout.jsx
import React from "react";
import { Box } from "@mui/material";
import Sidebar from "../components/adminLayout/SidebarLayout"
import PageHeader from "../components/adminCommon/PageHeader"

const DashboardLayout = ({
    title = "Dashboard", // default
    subtitle = "Overview of your business", // default
    rightSection,
    children,
  }) => {
    return (
      <Box sx={{ display: "flex" }}>
        {/* Sidebar (fixed left) */}
        <Sidebar />
  
        {/* Main Content */}
        <Box sx={{ flexGrow: 1, bgcolor: "#fafafa", minHeight: "100vh", p: 3 }}>
          {/* Page Header (top bar with title + button) */}
          <PageHeader title={title} subtitle={subtitle} rightSection={rightSection} />
  
          {/* Actual page content */}
          <Box sx={{ mt: 2 }}>{children}</Box>
        </Box>
      </Box>
    );
  };

export default DashboardLayout;
