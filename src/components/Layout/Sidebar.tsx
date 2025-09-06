import React from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
  Box,
  Typography,
  useTheme,
} from "@mui/material";
import {
  Dashboard as DashboardIcon,
  Person as PersonIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  Settings as SettingsIcon,
  Assessment as AssessmentIcon,
  People as PeopleIcon,
  WorkOutline as WorkOutlineIcon,
} from "@mui/icons-material";
import { useNavigate, useLocation } from "react-router-dom";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  userRole?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ open, onClose, userRole }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const drawerWidth = 240;

  const getMenuItems = () => {
    switch (userRole) {
      case "YOUTH":
        return [
          {
            text: "Dashboard",
            icon: <DashboardIcon />,
            path: "/youth",
          },
          {
            text: "Mi Perfil",
            icon: <PersonIcon />,
            path: "/youth/profile",
          },
          {
            text: "Buscar Empleos",
            icon: <WorkIcon />,
            path: "/jobs",
          },
          {
            text: "Mis Postulaciones",
            icon: <WorkOutlineIcon />,
            path: "/youth/applications",
          },
        ];
      case "COMPANY":
        return [
          {
            text: "Dashboard",
            icon: <DashboardIcon />,
            path: "/company",
          },
          {
            text: "Perfil de Empresa",
            icon: <BusinessIcon />,
            path: "/company/profile",
          },
          {
            text: "Publicar Empleo",
            icon: <WorkIcon />,
            path: "/company/post-job",
          },
          {
            text: "Mis Empleos",
            icon: <WorkOutlineIcon />,
            path: "/company/jobs",
          },
          {
            text: "Buscar Jóvenes",
            icon: <PeopleIcon />,
            path: "/youth-profiles",
          },
        ];
      case "ADMIN":
        return [
          {
            text: "Dashboard",
            icon: <DashboardIcon />,
            path: "/admin",
          },
          {
            text: "Estadísticas",
            icon: <AssessmentIcon />,
            path: "/admin/statistics",
          },
          {
            text: "Perfiles de Jóvenes",
            icon: <PeopleIcon />,
            path: "/admin/youth-profiles",
          },
          {
            text: "Perfiles de Empresas",
            icon: <BusinessIcon />,
            path: "/admin/company-profiles",
          },
          {
            text: "Gestión de Empleos",
            icon: <WorkIcon />,
            path: "/admin/jobs",
          },
        ];
      default:
        return [];
    }
  };

  const menuItems = getMenuItems();

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  const isActiveRoute = (path: string) => {
    return (
      location.pathname === path || location.pathname.startsWith(path + "/")
    );
  };

  return (
    <Drawer
      variant="temporary"
      open={open}
      onClose={onClose}
      ModalProps={{
        keepMounted: true, // Mejor rendimiento en dispositivos móviles
      }}
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          backgroundColor: "background.paper",
          borderRight: `1px solid ${theme.palette.divider}`,
        },
      }}
    >
      <Box sx={{ p: 2 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: "primary.main",
            textAlign: "center",
          }}
        >
          Youth Ready
        </Typography>
        <Typography
          variant="body2"
          sx={{
            color: "text.secondary",
            textAlign: "center",
            mt: 0.5,
          }}
        >
          {userRole === "YOUTH" && "Panel de Joven"}
          {userRole === "COMPANY" && "Panel de Empresa"}
          {userRole === "ADMIN" && "Panel de Administración"}
        </Typography>
      </Box>

      <Divider />

      <List sx={{ px: 1 }}>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              onClick={() => handleNavigation(item.path)}
              sx={{
                borderRadius: 1,
                mb: 0.5,
                backgroundColor: isActiveRoute(item.path)
                  ? "primary.light"
                  : "transparent",
                color: isActiveRoute(item.path)
                  ? "primary.contrastText"
                  : "text.primary",
                "&:hover": {
                  backgroundColor: isActiveRoute(item.path)
                    ? "primary.main"
                    : "action.hover",
                },
              }}
            >
              <ListItemIcon
                sx={{
                  color: isActiveRoute(item.path)
                    ? "primary.contrastText"
                    : "text.secondary",
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: isActiveRoute(item.path) ? 600 : 400,
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Box sx={{ flexGrow: 1 }} />

      <Divider />

      <List sx={{ px: 1 }}>
        <ListItem disablePadding>
          <ListItemButton
            onClick={() => navigate("/")}
            sx={{
              borderRadius: 1,
              mb: 0.5,
            }}
          >
            <ListItemIcon sx={{ minWidth: 40 }}>
              <SettingsIcon />
            </ListItemIcon>
            <ListItemText primary="Volver al Inicio" />
          </ListItemButton>
        </ListItem>
      </List>
    </Drawer>
  );
};

export default Sidebar;
