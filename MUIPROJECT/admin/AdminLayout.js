"use client";
import React, { useState } from "react";
import Box from "@mui/material/Box";
import CssBaseline from "@mui/material/CssBaseline";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useTheme } from "@mui/material/styles"; // <-- add this
import Sidebar from "./Sidebar";
import Topbar from "./Topbar";
import DashboardGrid from "./DashboardGrid";



export default function AdminLayout() {
  const theme = useTheme(); // <-- get theme from context
  const isSmall = useMediaQuery(theme.breakpoints.down("sm")); // <-- safe now
  const [mobileOpen, setMobileOpen] = useState(false);
 const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <>
      <Box
        sx={{
          display: "flex", minHeight: "100vh", bgcolor: "black" 
          


        
        
        }}
      
      >
        <CssBaseline />
        <Sidebar mobileOpen={mobileOpen}
      
          setMobileOpen={setMobileOpen} />
        <Box
          component="main"
          sx={{
            flex: 1,
          }}
        >
          <Topbar onMenuClick={() => setMobileOpen(true)} />
          <DashboardGrid />
 
        </Box>
      </Box>
    </>
  );
}
