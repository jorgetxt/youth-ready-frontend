import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  Chip,
  Avatar,
  useTheme,
} from "@mui/material";
import {
  Person as PersonIcon,
  Work as WorkIcon,
  TrendingUp as TrendingUpIcon,
  Notifications as NotificationsIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const YouthDashboard: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  // Datos de ejemplo - en una implementación real vendrían del estado
  const mockStats = {
    profileViews: 12,
    applications: 5,
    interviews: 2,
    savedJobs: 8,
  };

  const recentActivities = [
    {
      id: 1,
      type: "profile_view",
      message: "Tu perfil fue visto por TechCorp Solutions",
      time: "Hace 2 horas",
    },
    {
      id: 2,
      type: "application",
      message: "Postulación enviada a Desarrollador Frontend",
      time: "Hace 1 día",
    },
    {
      id: 3,
      type: "interview",
      message: "Entrevista programada para mañana",
      time: "Hace 2 días",
    },
  ];

  const quickActions = [
    {
      title: "Actualizar Perfil",
      description: "Mantén tu información actualizada",
      icon: <PersonIcon />,
      action: () => navigate("/youth/profile"),
      color: "primary",
    },
    {
      title: "Buscar Empleos",
      description: "Explora nuevas oportunidades",
      icon: <WorkIcon />,
      action: () => navigate("/jobs"),
      color: "secondary",
    },
    {
      title: "Mis Postulaciones",
      description: "Revisa el estado de tus aplicaciones",
      icon: <TrendingUpIcon />,
      action: () => navigate("/youth/applications"),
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
          Dashboard de Joven
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Bienvenido de vuelta. Aquí tienes un resumen de tu actividad reciente.
        </Typography>
      </Box>

      {/* Estadísticas */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "primary.main",
                  width: 56,
                  height: 56,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <PersonIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.profileViews}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Visitas al Perfil
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "secondary.main",
                  width: 56,
                  height: 56,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <WorkIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.applications}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Postulaciones
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "success.main",
                  width: 56,
                  height: 56,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <TrendingUpIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.interviews}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Entrevistas
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ height: "100%" }}>
            <CardContent sx={{ textAlign: "center", p: 3 }}>
              <Avatar
                sx={{
                  backgroundColor: "info.main",
                  width: 56,
                  height: 56,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <NotificationsIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.savedJobs}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Empleos Guardados
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Grid container spacing={4}>
        {/* Acciones Rápidas */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Acciones Rápidas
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
                  <CardContent sx={{ p: 2 }}>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                      <Avatar
                        sx={{
                          backgroundColor: `${action.color}.main`,
                          width: 48,
                          height: 48,
                        }}
                      >
                        {action.icon}
                      </Avatar>
                      <Box sx={{ flexGrow: 1 }}>
                        <Typography
                          variant="h6"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                        >
                          {action.title}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {action.description}
                        </Typography>
                      </Box>
                    </Box>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Grid>

        {/* Actividad Reciente */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Actividad Reciente
          </Typography>
          <Card>
            <CardContent sx={{ p: 0 }}>
              {recentActivities.map((activity, index) => (
                <Box
                  key={activity.id}
                  sx={{
                    p: 2,
                    borderBottom:
                      index < recentActivities.length - 1
                        ? "1px solid"
                        : "none",
                    borderColor: "divider",
                    "&:last-child": {
                      borderBottom: "none",
                    },
                  }}
                >
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="body1" sx={{ mb: 0.5 }}>
                        {activity.message}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {activity.time}
                      </Typography>
                    </Box>
                    <Chip
                      label={
                        activity.type === "profile_view"
                          ? "Vista"
                          : activity.type === "application"
                          ? "Postulación"
                          : "Entrevista"
                      }
                      size="small"
                      color={
                        activity.type === "profile_view"
                          ? "info"
                          : activity.type === "application"
                          ? "primary"
                          : "success"
                      }
                      variant="outlined"
                    />
                  </Box>
                </Box>
              ))}
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default YouthDashboard;
