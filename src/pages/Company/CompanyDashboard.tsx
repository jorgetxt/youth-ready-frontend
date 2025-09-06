import React from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Avatar,
} from "@mui/material";
import {
  Business as BusinessIcon,
  Work as WorkIcon,
  People as PeopleIcon,
  TrendingUp as TrendingUpIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const CompanyDashboard: React.FC = () => {
  const navigate = useNavigate();

  // Datos de ejemplo
  const mockStats = {
    activeJobs: 8,
    totalApplications: 45,
    profileViews: 23,
    interviews: 12,
  };

  const recentApplications = [
    {
      id: 1,
      candidateName: "María González",
      position: "Desarrollador Frontend",
      status: "pending",
      time: "Hace 2 horas",
    },
    {
      id: 2,
      candidateName: "Carlos Rodríguez",
      position: "Desarrollador Backend",
      status: "reviewing",
      time: "Hace 1 día",
    },
    {
      id: 3,
      candidateName: "Ana Martínez",
      position: "Diseñador UX/UI",
      status: "interviewing",
      time: "Hace 2 días",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "warning";
      case "reviewing":
        return "info";
      case "interviewing":
        return "primary";
      case "accepted":
        return "success";
      case "rejected":
        return "error";
      default:
        return "default";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "pending":
        return "Pendiente";
      case "reviewing":
        return "En Revisión";
      case "interviewing":
        return "Entrevista";
      case "accepted":
        return "Aceptado";
      case "rejected":
        return "Rechazado";
      default:
        return "Desconocido";
    }
  };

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
          Dashboard de Empresa
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Gestiona tus ofertas de empleo y candidatos de manera eficiente.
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
                <WorkIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.activeJobs}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Empleos Activos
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
                <PeopleIcon sx={{ fontSize: 28 }} />
              </Avatar>
              <Typography variant="h4" sx={{ fontWeight: 700, mb: 1 }}>
                {mockStats.totalApplications}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                Total Postulaciones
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
                  backgroundColor: "info.main",
                  width: 56,
                  height: 56,
                  mx: "auto",
                  mb: 2,
                }}
              >
                <BusinessIcon sx={{ fontSize: 28 }} />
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
      </Grid>

      <Grid container spacing={4}>
        {/* Acciones Rápidas */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Acciones Rápidas
          </Typography>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Card
                sx={{
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  },
                }}
                onClick={() => navigate("/company/post-job")}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        backgroundColor: "primary.main",
                        width: 56,
                        height: 56,
                      }}
                    >
                      <WorkIcon sx={{ fontSize: 28 }} />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        Publicar Nuevo Empleo
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        Crea una nueva oferta de empleo para atraer talento
                        juvenil
                      </Typography>
                      <Button variant="contained" size="small">
                        Crear Empleo
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12}>
              <Card
                sx={{
                  cursor: "pointer",
                  transition: "transform 0.2s ease, box-shadow 0.2s ease",
                  "&:hover": {
                    transform: "translateY(-2px)",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  },
                }}
                onClick={() => navigate("/youth-profiles")}
              >
                <CardContent sx={{ p: 3 }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                    <Avatar
                      sx={{
                        backgroundColor: "secondary.main",
                        width: 56,
                        height: 56,
                      }}
                    >
                      <PeopleIcon sx={{ fontSize: 28 }} />
                    </Avatar>
                    <Box sx={{ flexGrow: 1 }}>
                      <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                        Buscar Candidatos
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 2 }}
                      >
                        Explora perfiles de jóvenes talentosos disponibles
                      </Typography>
                      <Button variant="outlined" size="small" color="secondary">
                        Explorar Perfiles
                      </Button>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>

        {/* Postulaciones Recientes */}
        <Grid item xs={12} md={6}>
          <Typography variant="h5" sx={{ mb: 3, fontWeight: 600 }}>
            Postulaciones Recientes
          </Typography>
          <Card>
            <CardContent sx={{ p: 0 }}>
              {recentApplications.map((application, index) => (
                <Box
                  key={application.id}
                  sx={{
                    p: 2,
                    borderBottom:
                      index < recentApplications.length - 1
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
                      <Typography
                        variant="h6"
                        sx={{ fontWeight: 600, mb: 0.5 }}
                      >
                        {application.candidateName}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        sx={{ mb: 1 }}
                      >
                        {application.position}
                      </Typography>
                      <Typography variant="caption" color="text.secondary">
                        {application.time}
                      </Typography>
                    </Box>
                    <Chip
                      label={getStatusLabel(application.status)}
                      size="small"
                      color={getStatusColor(application.status) as any}
                      variant="outlined"
                    />
                  </Box>
                </Box>
              ))}
            </CardContent>
            <Box sx={{ p: 2, borderTop: "1px solid", borderColor: "divider" }}>
              <Button
                fullWidth
                variant="outlined"
                onClick={() => navigate("/company/applications")}
              >
                Ver Todas las Postulaciones
              </Button>
            </Box>
          </Card>
        </Grid>
      </Grid>
    </Box>
  );
};

export default CompanyDashboard;
