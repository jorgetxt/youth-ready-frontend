import React from "react";
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  CardActions,
  Container,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import {
  Work as WorkIcon,
  Person as PersonIcon,
  Business as BusinessIcon,
  TrendingUp as TrendingUpIcon,
  Security as SecurityIcon,
  Support as SupportIcon,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";

const HomePage: React.FC = () => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const navigate = useNavigate();

  const features = [
    {
      icon: <WorkIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Ofertas de Empleo",
      description:
        "Encuentra las mejores oportunidades laborales adaptadas a tu perfil y experiencia.",
    },
    {
      icon: <PersonIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Perfiles de Jóvenes",
      description:
        "Destaca tus habilidades y experiencia con un perfil profesional atractivo.",
    },
    {
      icon: <BusinessIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Empresas Aliadas",
      description:
        "Conecta con empresas innovadoras que valoran el talento juvenil.",
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Crecimiento Profesional",
      description:
        "Desarrolla tu carrera con oportunidades de aprendizaje y desarrollo.",
    },
    {
      icon: <SecurityIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Seguridad y Privacidad",
      description:
        "Tus datos están protegidos con las mejores prácticas de seguridad.",
    },
    {
      icon: <SupportIcon sx={{ fontSize: 40, color: "primary.main" }} />,
      title: "Soporte Personalizado",
      description:
        "Recibe ayuda y orientación en cada paso de tu búsqueda laboral.",
    },
  ];

  return (
    <Box sx={{ minHeight: "100vh" }}>
      {/* Hero Section */}
      <Box
        sx={{
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
          color: "white",
          py: { xs: 8, md: 12 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="lg">
          <Typography
            variant="h1"
            sx={{
              fontSize: { xs: "2.5rem", md: "4rem" },
              fontWeight: 700,
              mb: 3,
              lineHeight: 1.2,
            }}
          >
            Conecta tu Talento con
            <br />
            <Box component="span" sx={{ color: "secondary.main" }}>
              Oportunidades
            </Box>
          </Typography>

          <Typography
            variant="h5"
            sx={{
              mb: 4,
              opacity: 0.9,
              maxWidth: "800px",
              mx: "auto",
              lineHeight: 1.6,
            }}
          >
            Youth Ready es la plataforma que conecta jóvenes talentosos con
            empresas innovadoras. Construye tu futuro profesional con nosotros.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/register")}
              sx={{
                backgroundColor: "secondary.main",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  backgroundColor: "secondary.dark",
                },
              }}
            >
              Comenzar Ahora
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/jobs")}
              sx={{
                borderColor: "rgba(255,255,255,0.3)",
                color: "white",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  borderColor: "rgba(255,255,255,0.5)",
                  backgroundColor: "rgba(255,255,255,0.1)",
                },
              }}
            >
              Explorar Empleos
            </Button>
          </Box>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Typography
          variant="h2"
          sx={{
            textAlign: "center",
            mb: 6,
            fontWeight: 600,
            color: "text.primary",
          }}
        >
          ¿Por qué elegir Youth Ready?
        </Typography>

        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  display: "flex",
                  flexDirection: "column",
                  transition: "transform 0.3s ease, box-shadow 0.3s ease",
                  "&:hover": {
                    transform: "translateY(-8px)",
                    boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                  },
                }}
              >
                <CardContent sx={{ flexGrow: 1, textAlign: "center", p: 3 }}>
                  <Box sx={{ mb: 2 }}>{feature.icon}</Box>
                  <Typography
                    variant="h5"
                    component="h3"
                    sx={{
                      mb: 2,
                      fontWeight: 600,
                      color: "text.primary",
                    }}
                  >
                    {feature.title}
                  </Typography>
                  <Typography
                    variant="body1"
                    color="text.secondary"
                    sx={{ lineHeight: 1.6 }}
                  >
                    {feature.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: "grey.50",
          py: { xs: 6, md: 10 },
          textAlign: "center",
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            sx={{
              mb: 3,
              fontWeight: 600,
              color: "text.primary",
            }}
          >
            ¿Listo para comenzar?
          </Typography>

          <Typography
            variant="h6"
            sx={{
              mb: 4,
              color: "text.secondary",
              lineHeight: 1.6,
            }}
          >
            Únete a miles de jóvenes que ya han encontrado su oportunidad
            laboral ideal. Crea tu perfil hoy mismo y comienza tu camino hacia
            el éxito profesional.
          </Typography>

          <Box
            sx={{
              display: "flex",
              gap: 2,
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate("/register")}
              sx={{
                backgroundColor: "primary.main",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  backgroundColor: "primary.dark",
                },
              }}
            >
              Crear Perfil
            </Button>
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate("/login")}
              sx={{
                borderColor: "primary.main",
                color: "primary.main",
                px: 4,
                py: 1.5,
                fontSize: "1.1rem",
                "&:hover": {
                  backgroundColor: "primary.main",
                  color: "white",
                },
              }}
            >
              Iniciar Sesión
            </Button>
          </Box>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
