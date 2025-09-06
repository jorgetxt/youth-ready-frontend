import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Avatar,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
} from "@mui/material";
import {
  Assessment as AssessmentIcon,
  People as PeopleIcon,
  Business as BusinessIcon,
  Work as WorkIcon,
  TrendingUp as TrendingUpIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const AdminDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Datos de ejemplo
  const mockStats = {
    totalUsers: 1247,
    youthProfiles: 892,
    companyProfiles: 156,
    activeJobs: 234,
    totalApplications: 1890,
    systemHealth: "Excelente",
  };

  const recentActivities = [
    {
      id: 1,
      type: "user_registration",
      message: "Nuevo usuario registrado: maria.gonzalez@email.com",
      time: "Hace 15 minutos",
    },
    {
      id: 2,
      type: "job_posted",
      message: "Nueva oferta de empleo publicada por TechCorp Solutions",
      time: "Hace 1 hora",
    },
    {
      id: 3,
      type: "profile_updated",
      message: "Perfil de joven actualizado: Carlos Rodríguez",
      time: "Hace 2 horas",
    },
    {
      id: 4,
      type: "application_submitted",
      message: "Nueva postulación recibida para Desarrollador Frontend",
      time: "Hace 3 horas",
    },
  ];

  const quickActions = [
    {
      title: "Ver Estadísticas",
      description: "Revisa métricas y reportes del sistema",
      icon: <AssessmentIcon />,
      action: () => navigate("/admin/statistics"),
      color: "primary",
    },
    {
      title: "Gestionar Usuarios",
      description: "Administra usuarios y perfiles del sistema",
      icon: <PeopleIcon />,
      action: () => navigate("/admin/users"),
      color: "secondary",
    },
    {
      title: "Monitorear Empleos",
      description: "Revisa ofertas de empleo y postulaciones",
      icon: <WorkIcon />,
      action: () => navigate("/admin/jobs"),
      color: "success",
    },
  ];

  return (
    <Box sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            mb: 1,
          }}
        >
          Panel de Administración
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Supervisa y gestiona la plataforma Youth Ready desde un solo lugar.
        </Typography>
      </Box>

      {/* Estadísticas Principales */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "primary.main",
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <PeopleIcon sx={{ fontSize: 32 }} />
              </Avatar>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.totalUsers}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                Usuarios Totales
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Jóvenes, empresas y administradores
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "secondary.main",
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <WorkIcon sx={{ fontSize: 32 }} />
              </Avatar>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.activeJobs}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                Empleos Activos
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Ofertas de empleo disponibles
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={4}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "success.main",
                  width: 64,
                  height: 64,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <TrendingUpIcon sx={{ fontSize: 32 }} />
              </Avatar>
              <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.totalApplications}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ mb: 1 }}>
                Postulaciones
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total de aplicaciones recibidas
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Estadísticas Secundarias */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.youthProfiles}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Perfiles de Jóvenes
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.companyProfiles}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Perfiles de Empresas
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.systemHealth}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Estado del Sistema
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 2 }}>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                99.9%
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Uptime
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={4}>
        {/* Acciones Rápidas */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Acciones de Administración
          </Typography>
          <Grid container spacing={2}>
            {quickActions.map((action, index) => (
              <Grid item xs={12} key={index}>
                <Card
                  sx={{
                    cursor: "pointer",
                    transition: "transform 0.2s ease, box-shadow 0.2s ease",
                    "&:hover": {
                      transform: "translateY(-2px)",
                      boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                    },
                  }}
                  onClick={action.action}
                >
                  <CardContent sx={{ p: 3 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        sx={{
                          backgroundColor: `${action.color}.main`,
                          width: 56,
                          height: 56,
                        }}
                      >
                        {action.icon}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 1 }}
                        >
                          {action.title}
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mb: 2 }}
                        >
                          {action.description}
                        </Typography>
                        <Button variant="contained" size="small">
                          Acceder
                        </Button>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Actividad del Sistema */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Actividad del Sistema
          </Typography>
          <Card>
            <CardContent sx={{ p: 0 }}>
              <List>
                {recentActivities.map((activity, index) => (
                  <ListItem
                    key={activity.id}
                    sx={{
                      borderBottom:
                        index < recentActivities.length - 1
                          ? "1px solid"
                          : "none",
                      borderColor: "divider",
                    }}
                  >
                    <ListItemIcon>
                      <Avatar
                        sx={{
                          backgroundColor: "info.main",
                          width: 32,
                          height: 32,
                        }}
                      >
                        <NotificationsIcon sx={{ fontSize: 16 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={activity.message}
                      secondary={activity.time}
                      primaryTypographyProps={{
                        variant: "body2",
                        sx: { fontWeight: 500 },
                      }}
                      secondaryTypographyProps={{
                        variant: "caption",
                      }}
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
            <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "divider" }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/admin/activity-log")}
              >
                Ver Log Completo
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default AdminDashboard;
