import React, { useState } from "react";
import {AppBar,Toolbar,IconButton,Typography,Box,Button,Drawer,List,ListItem,ListItemText,useMediaQuery,useTheme,Divider } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircle from "@mui/icons-material/AccountCircle";
import { Building2, LogOut } from "lucide-react";
const pages = [""];

const ResponsiveNavbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setDrawerOpen((prev) => !prev);
  };

  
  return (
    <>
      <AppBar
        position="static"
        sx={{
          backgroundColor: "white",
          boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {isMobile ? (
            <>
              <Typography
                variant="h6"
                component="div"
                sx={{
                  fontWeight: "bold",
                  color: "#1976d2",
                }}
              >
                BazaarKhaata
              </Typography>
              <IconButton
                edge="start"
                sx={{ color: "#1976d2" }}
                aria-label="menu"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            </>
          ) : (
            <>
              {/* Left side: Logo + Menu */}
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {/* Logo */}
                <Box
                  sx={{
                    width: 48,
                    height: 48,
                    borderRadius: 3,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    backgroundColor: "#e3f2fd",
                    boxShadow: "0 4px 10px rgba(25, 118, 210, 0.3)",
                  }}
                >
                  <Building2 size={24} color="#1976d2" />
                </Box>
  
                {/* App Name + Tagline */}
                <Box>
                  <Typography
                    variant="h6"
                    fontWeight="bold"
                    sx={{ color: "#1976d2" }}
                  >
                    BazaarKhaata
                  </Typography>
                  <Typography
                    variant="caption"
                    fontWeight={500}
                    sx={{ color: "#555" }}
                  >
                    Premium Business Management
                  </Typography>
                </Box>
  
                {/* Menu Links */}
                <Box sx={{ display: "flex", gap: 2, ml: 4 }}>
                  {pages.map((page) => (
                    <Button
                      key={page}
                      sx={{
                        color: "#1976d2",
                        textTransform: "none",
                        fontWeight: 500,
                        "&:hover": {
                          backgroundColor: "#f5f5f5",
                          borderRadius: 1,
                        },
                      }}
                    >
                      {page}
                    </Button>
                  ))}
                </Box>
              </Box>
  
              {/* Right side: Profile */}
              <Box>
                <IconButton sx={{ color: "#1976d2" }}>
                  <AccountCircle />
                </IconButton>
              </Box>
            </>
          )}
        </Toolbar>
      </AppBar>
  
      {/* Drawer for mobile */}
      <Drawer anchor="left" open={drawerOpen} onClose={handleDrawerToggle}>
        <Box sx={{ width: 250 }}>
          {/* Close Button */}
          <Box display="flex" justifyContent="flex-end" p={1}>
            <IconButton onClick={handleDrawerToggle}>
              <CloseIcon />
            </IconButton>
          </Box>
          <Divider />
  
          {/* Navigation Links */}
          <List>
            {pages.map((text) => (
              <ListItem button key={text} onClick={handleDrawerToggle}>
                <ListItemText primary={text} />
              </ListItem>
            ))}
            <ListItem button onClick={handleDrawerToggle}>
              <ListItemText primary="Profile" />
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
  
};

export default ResponsiveNavbar;
