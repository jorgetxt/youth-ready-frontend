import React, { useState } from "react";
import { Box, CssBaseline } from "@mui/material";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "../../store/store";
import { setSidebarOpen } from "../../store/slices/uiSlice";
import Header from "./Header";
import Sidebar from "./Sidebar";
import NotificationSystem from "../UI/NotificationSystem";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const dispatch = useDispatch();
  const { sidebarOpen } = useSelector((state: RootState) => state.ui);
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  const handleSidebarToggle = () => {
    dispatch(setSidebarOpen(!sidebarOpen));
  };

  const handleSidebarClose = () => {
    dispatch(setSidebarOpen(false));
  };

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <CssBaseline />

      {/* Header */}
      <Header
        onMenuClick={handleSidebarToggle}
        isAuthenticated={isAuthenticated}
        user={user}
      />

      {/* Sidebar */}
      {isAuthenticated && (
        <Sidebar
          open={sidebarOpen}
          onClose={handleSidebarClose}
          userRole={user?.role}
        />
      )}

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          width: "100%",
          minHeight: "100vh",
          pt: 8, // Espacio para el header
          pl: isAuthenticated && sidebarOpen ? "240px" : 0,
          transition: "padding-left 0.3s ease",
        }}
      >
        {children}
      </Box>

      {/* Notification system */}
      <NotificationSystem />
    </Box>
  );
};

export default Layout;
