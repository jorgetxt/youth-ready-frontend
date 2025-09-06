import React from "react";
import { Navigate } from "react-router-dom";
import { Box, Typography, CircularProgress } from "@mui/material";

interface ProtectedRouteProps {
  children: React.ReactNode;
  isAuthenticated: boolean;
  userRole?: string;
  allowedRoles?: string[];
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  isAuthenticated,
  userRole,
  allowedRoles,
}) => {
  // Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Si hay roles permitidos y el usuario no tiene uno de ellos, redirigir al home
  if (allowedRoles && userRole && !allowedRoles.includes(userRole)) {
    return <Navigate to="/" replace />;
  }

  // Si está autenticado y tiene los permisos, mostrar el contenido
  return <>{children}</>;
};

export default ProtectedRoute;
