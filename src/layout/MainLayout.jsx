import { useState, useEffect, useContext } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";
// import { AuthContext } from "../context/AuthContext";
import { Box, Container } from "@mui/material";

const MainLayout = () => {
  // const { user } = useContext(AuthContext);
  const userType = ""; // Placeholder for user type

  return (
    <Box display="flex" flexDirection="column" minHeight="100vh">
      <Navbar userType={userType} />
      
      <Box component="main" flex={1} py={4}>
        <Container maxWidth="lg">
          <Outlet />
        </Container>
      </Box>
      
      <Footer />
    </Box>
  );
};

export default MainLayout;
