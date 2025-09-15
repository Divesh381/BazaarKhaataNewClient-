import React from "react";
import { Box, Typography, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Building2 } from "lucide-react";

const LogoHeader = () => {
  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        px: 2,
        py: 1.5,
        height: 66,
        backgroundColor: "#F5F5F5",
      }}
    >
      {/* Left: Icon + Text */}
      <Box sx={{ display: "flex", gap: 2 }}>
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
          <Building2 size={21} color="white" />
        </Box>

        {/* Brand Name */}
        <Box>
          <Typography
            variant="subtitle1"
            sx={{ fontWeight: 600, fontSize: 18, color: "#111827", lineHeight: 1.3 }}
          >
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
        <MenuIcon sx={{ fontSize: 18, color: "#6B7280" }} />
      </IconButton>
    </Box>
  );
};

export default LogoHeader;
