import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemText,
  useMediaQuery,
  useTheme,
  Divider 
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircle from "@mui/icons-material/AccountCircle";

const pages = ["Courses","Services","About", "Contact"];

const ResponsiveNavbar = () => {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const handleDrawerToggle = () => {
    setDrawerOpen((prev) => !prev);
  };

  return (
    <>
      <AppBar position="static" sx={{ backgroundColor: "#1976d2" }}>
        <Toolbar sx={{ justifyContent: "space-between" }}>
          {isMobile ? (
            <>
              <Typography variant="h6" component="div">
                Mysite
              </Typography>
              <IconButton
                edge="start"
                color="inherit"
                aria-label="menu"
                onClick={handleDrawerToggle}
              >
                <MenuIcon />
              </IconButton>
            </>
          ) : (
            <>
              {/* Left side: Logo + Menu */}
              <Box sx={{ display: "flex", alignItems: "center" }}>
                <Typography variant="h6" component="div">
                    Mysite
                </Typography>

                <Box sx={{ display: "flex", gap: 2, ml: 4 }}>
                    {pages.map((page) => (
                    <Button key={page} color="inherit">
                        {page}
                    </Button>
                    ))}
                </Box>
                </Box>

              {/* Right side: Profile icon */}
              <Box>
                <IconButton color="inherit">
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
