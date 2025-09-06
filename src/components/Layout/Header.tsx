import React, { useState } from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Box,
  Avatar,
  Menu,
  MenuItem,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Work as WorkIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "../../store/slices/authSlice";
import { User } from "../../store/slices/authSlice";
import { AppDispatch } from "../../store/store";

interface HeaderProps {
  onMenuClick: () => void;
  isAuthenticated: boolean;
  user: User | null;
}

const Header: React.FC<HeaderProps> = ({
  onMenuClick,
  isAuthenticated,
  user,
}) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    handleMenuClose();
    navigate("/");
  };

  const handleProfileClick = () => {
    handleMenuClose();
    if (user?.role === "YOUTH") {
      navigate("/youth/profile");
    } else if (user?.role === "COMPANY") {
      navigate("/company/profile");
    } else if (user?.role === "ADMIN") {
      navigate("/admin");
    }
  };

  const getRoleDisplayName = (role: string) => {
    switch (role) {
      case "YOUTH":
        return "Joven";
      case "COMPANY":
        return "Empresa";
      case "ADMIN":
        return "Administrador";
      default:
        return "Usuario";
    }
  };

  return (
    <AppBar
      position="fixed"
      sx={{
        zIndex: theme.zIndex.drawer + 1,
        backgroundColor: "primary.main",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
      }}
    >
      <Toolbar>
        {/* Botón de menú para usuarios autenticados */}
        {isAuthenticated && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={onMenuClick}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Logo y título */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            cursor: "pointer",
            flexGrow: 1,
          }}
          onClick={() => navigate("/")}
        >
          <WorkIcon sx={{ mr: 1, fontSize: 32 }} />
          <Typography
            variant="h6"
            component="div"
            sx={{
              fontWeight: 700,
              fontSize: { xs: "1.1rem", sm: "1.25rem" },
            }}
          >
            Youth Ready
          </Typography>
        </Box>

        {/* Navegación principal */}
        {!isAuthenticated && (
          <Box sx={{ display: { xs: "none", md: "flex" }, gap: 2 }}>
            <Button
              color="inherit"
              onClick={() => navigate("/jobs")}
              startIcon={<WorkIcon />}
            >
              Empleos
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate("/youth-profiles")}
              startIcon={<PersonIcon />}
            >
              Jóvenes
            </Button>
            <Button
              color="inherit"
              onClick={() => navigate("/companies")}
              startIcon={<BusinessIcon />}
            >
              Empresas
            </Button>
          </Box>
        )}

        {/* Botones de autenticación */}
        {!isAuthenticated ? (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Button
              color="inherit"
              variant="outlined"
              onClick={() => navigate("/login")}
              sx={{
                borderColor: "rgba(255,255,255,0.3)",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                },
              }}
            >
              Iniciar Sesión
            </Button>
            <Button
              variant="contained"
              onClick={() => navigate("/register")}
              sx={{
                backgroundColor: "secondary.main",
                "&:hover": {
                  backgroundColor: "secondary.dark",
                },
              }}
            >
              Registrarse
            </Button>
          </Box>
        ) : (
          /* Usuario autenticado */
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography
              variant="body2"
              sx={{
                display: { xs: "none", sm: "block" },
                color: "rgba(255,255,255,0.8)",
              }}
            >
              {getRoleDisplayName(user?.role || "")}
            </Typography>
            <IconButton onClick={handleMenuOpen} sx={{ p: 0 }}>
              <Avatar
                sx={{
                  width: 40,
                  height: 40,
                  backgroundColor: "secondary.main",
                  fontSize: "1rem",
                }}
              >
                {user?.email?.charAt(0).toUpperCase()}
              </Avatar>
            </IconButton>

            {/* Menú de usuario */}
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{
                vertical: "bottom",
                horizontal: "right",
              }}
              transformOrigin={{
                vertical: "top",
                horizontal: "right",
              }}
            >
              <MenuItem onClick={handleProfileClick}>Mi Perfil</MenuItem>
              <MenuItem onClick={handleLogout}>Cerrar Sesión</MenuItem>
            </Menu>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Header;
