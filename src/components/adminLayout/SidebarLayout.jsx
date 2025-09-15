// import React from "react";
// import {
//   Drawer,
//   List,
//   ListItem,
//   ListItemButton,
//   ListItemIcon,
//   ListItemText,
//   Typography,
//   Box,
//   Divider,
//   Button,
// } from "@mui/material";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import PeopleIcon from "@mui/icons-material/People";
// import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
// import LogoutIcon from "@mui/icons-material/Logout";
// import BusinessIcon from "@mui/icons-material/Business";
// import ContactsIcon from "@mui/icons-material/Contacts";

// const Sidebar = () => {
//   return (
//     <Drawer
//       variant="permanent"
//       sx={{
//         width: 240,
//         flexShrink: 0,
//         "& .MuiDrawer-paper": {
//           width: 240,
//           boxSizing: "border-box",
//           borderRight: "1px solid #eee",
//         },
//       }}
//     >
//       {/* Logo Section */}
//       <Box sx={{ p: 2, textAlign: "center" }}>
//         <Typography variant="h6" fontWeight="bold">
//           BazaarKhaata
//         </Typography>
//         <Typography variant="body2" color="text.secondary">
//           Business Manager
//         </Typography>
//       </Box>
//       <Divider />

//       {/* Menu Items */}
//       <List>
//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <DashboardIcon />
//             </ListItemIcon>
//             <ListItemText primary="Dashboard" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton selected>
//             <ListItemIcon>
//               <PeopleIcon />
//             </ListItemIcon>
//             <ListItemText primary="People" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <BusinessIcon />
//             </ListItemIcon>
//             <ListItemText primary="Customers" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <BusinessIcon />
//             </ListItemIcon>
//             <ListItemText primary="Vendors" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <ContactsIcon />
//             </ListItemIcon>
//             <ListItemText primary="Contacts" />
//           </ListItemButton>
//         </ListItem>

//         <ListItem disablePadding>
//           <ListItemButton>
//             <ListItemIcon>
//               <ShoppingCartIcon />
//             </ListItemIcon>
//             <ListItemText primary="Products" />
//           </ListItemButton>
//         </ListItem>
//       </List>

//       <Box sx={{ flexGrow: 1 }} />

//       {/* Logout */}
//       <Box sx={{ p: 2 }}>
//         <Button
//           fullWidth
//           variant="outlined"
//           color="error"
//           startIcon={<LogoutIcon />}
//         >
//           Logout
//         </Button>
//       </Box>
//     </Drawer>
//   );
// };

// export default Sidebar;

import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Box,
  Divider,
  Button,
  Collapse,
  Chip,
  IconButton, Avatar 
} from "@mui/material";

// Correct Icons (Updated)
import DashboardIcon from "@mui/icons-material/InsertChartOutlinedOutlined";
// import DashboardIcon from "@mui/icons-material/InsertChart";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";
import PersonOutlineIcon from "@mui/icons-material/PersonOutline";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import ContactsOutlinedIcon from "@mui/icons-material/ContactsOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LogoutIcon from "@mui/icons-material/Logout";
import ExpandLess from "@mui/icons-material/ExpandLess";
import ExpandMore from "@mui/icons-material/ExpandMore";
import MenuIcon from "@mui/icons-material/Menu";
import ApartmentIcon from "@mui/icons-material/Apartment"; 
import { Building2, LogOut } from "lucide-react";
const Sidebar = () => {
  const [activeItem, setActiveItem] = useState("people");


const handleClick = (item) => {
    setActiveItem((prev) => (prev === item ? "" : item));

  };

  return (
    <Drawer
      variant="permanent"
      sx={{
        width: 290,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: 290,
          boxSizing: "border-box",
          borderRight: "1px solid #eee",
          backgroundColor: "#F5F5F5",
        //   display: "flex",
        //  alignItems: "center",
        },
      }}
    >
    {/* Logo Section */}
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 1.5,
        height: 66,
        backgroundColor: "#F5F5F5",
      }}>
        {/* Left: Icon + Text */}
        <Box sx={{ display: "flex",gap: 2 }}>
            {/* Logo */}
            <Box
            sx={{
                width: 40,
                height: 41,
                borderRadius: 3,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#42a5f5",
                boxShadow: "0 4px 10px rgba(25, 118, 210, 0.3)",
            }}
            >
            <Building2 size={21} color="white"/>
            </Box>
            

            <Box>
            <Typography variant="subtitle1"
               sx={{ fontWeight: 600, fontSize: 18, color: "#111827", lineHeight: 1.3 }}>
                BazaarKhaata
            </Typography>
            <Typography
                variant="caption"
                color="text.secondary"
                sx={{ fontSize: 12 }}
            >
                Business Manager
            </Typography>
            </Box>

           
        </Box>

        {/* Right: Hamburger Icon */}
            <IconButton>
                <MenuIcon sx={{ fontSize:18, color: "#6B7280" }} />
            </IconButton>
           
    </Box>

      <Divider />


      <List sx={{ pl: 1.8 }}> 
        {/* Dashboard */}
        <ListItemButton
          selected={activeItem === "dashboard"}
          onClick={() => handleClick("dashboard")}
          sx={{ py: 1.5 }}
        >
          <ListItemIcon sx={{ minWidth: 32}}>
            <DashboardIcon fontSize="small" htmlColor="#424242"  />
          </ListItemIcon>
          <ListItemText
            primary="Dashboard"
            primaryTypographyProps={{ fontSize: 14, fontWeight: 600, color: "#424242",}}
          />
        </ListItemButton>

        {/* People */}
        <ListItemButton
          selected={activeItem === "people"}
          onClick={() => handleClick("people")}
          sx={{ py: 1.5 }}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            <GroupOutlinedIcon fontSize="small" htmlColor="#424242" />
          </ListItemIcon>
          <ListItemText
            primary="People"
            primaryTypographyProps={{ fontSize: 14, fontWeight: 600,color: "#424242", }}
          />
          {activeItem === "people" ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={activeItem === "people"} timeout="auto" unmountOnExit>
          <List component="div" disablePadding sx={{ pl: 4 }}>
            {/* Customers */}
            <ListItemButton sx={{ py: 1.2 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <PersonOutlineIcon fontSize="small" htmlColor="#424242"/>
              </ListItemIcon>
              <ListItemText
                primary="Customers"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 600,color: "#424242", }}
              />
              <Chip label="2" size="small" />
            </ListItemButton>

            {/* Vendors */}
            <ListItemButton sx={{ py: 1.2 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <LocalShippingOutlinedIcon fontSize="small" htmlColor="#424242"/>
              </ListItemIcon>
              <ListItemText
                primary="Vendors"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 600,color: "#424242", }}
              />
              <Chip label="2" size="small" />
            </ListItemButton>

            {/* Contacts */}
            <ListItemButton sx={{ py: 1.2 }}>
              <ListItemIcon sx={{ minWidth: 32 }}>
                <ContactsOutlinedIcon fontSize="small" htmlColor="#424242"/>
              </ListItemIcon>
              <ListItemText
                primary="Contacts"
                primaryTypographyProps={{ fontSize: 14, fontWeight: 600,color: "#424242", }}
              />
              <Chip label="1" size="small" />
            </ListItemButton>
          </List>
        </Collapse>

        {/* Products */}
        <ListItemButton
          selected={activeItem === "products"}
          onClick={() => handleClick("products")}
          sx={{ py: 1.5 }}
        >
          <ListItemIcon sx={{ minWidth: 32 }}>
            <Inventory2OutlinedIcon fontSize="small" htmlColor="#424242"/>
          </ListItemIcon>
          <ListItemText
            primary="Products"
            primaryTypographyProps={{ fontSize: 14, fontWeight: 600,color: "#424242", }}
          />
        </ListItemButton>
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider />
      {/* Logout */}
      <Box sx={{ p: 2 }}>
        <Button
          fullWidth
        //   variant="outlined"
          color="error"
          startIcon={<LogoutIcon />}
        >
          Logout
        </Button>
      </Box>
    </Drawer>
  );
};

export default Sidebar;
