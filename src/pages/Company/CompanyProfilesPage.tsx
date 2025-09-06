import React, { useState, useEffect } from "react";
import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardActions,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  Avatar,
  InputAdornment,
  useTheme,
} from "@mui/material";
import {
  Search as SearchIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
  FilterList as FilterIcon,
  Language as LanguageIcon,
  Phone as PhoneIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { fetchCompanyProfiles } from "../../store/slices/companiesSlice";
import { RootState, AppDispatch } from "../../store/store";

const CompanyProfilesPage: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const { profiles, isLoading } = useSelector(
    (state: RootState) => state.companies
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    industry: "",
    location: "",
  });

  useEffect(() => {
    dispatch(fetchCompanyProfiles());
  }, [dispatch]);

  const handleFilterChange = (field: string, value: any) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      industry: "",
      location: "",
    });
    setSearchTerm("");
  };

  const industries = [
    "Tecnología",
    "Salud",
    "Educación",
    "Finanzas",
    "Retail",
    "Manufactura",
    "Servicios",
    "Consultoría",
    "Marketing",
    "Logística",
    "Construcción",
    "Agricultura",
    "Turismo",
    "Medios",
    "Otros",
  ];

  // Filtrar perfiles basado en búsqueda y filtros
  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch =
      searchTerm === "" ||
      profile.companyName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.industry?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.description?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.location?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesIndustry =
      filters.industry === "" || profile.industry === filters.industry;

    const matchesLocation =
      filters.location === "" ||
      profile.location?.toLowerCase().includes(filters.location.toLowerCase());

    return matchesSearch && matchesIndustry && matchesLocation;
  });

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
          Perfiles de Empresas
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Conoce las empresas aliadas que ofrecen oportunidades laborales
        </Typography>
      </Box>

      {/* Filtros de búsqueda */}
      <Card sx={{ mb: 4, p: 3 }}>
        <Typography variant="h6" sx={{ mb: 3, fontWeight: 600 }}>
          <FilterIcon sx={{ mr: 1, verticalAlign: "middle" }} />
          Filtros de Búsqueda
        </Typography>

        <Grid container spacing={3}>
          {/* Búsqueda por texto */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Buscar empresas"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              placeholder="Ej: Nombre de empresa, industria, descripción..."
            />
          </Grid>

          {/* Industria */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Industria</InputLabel>
              <Select
                value={filters.industry}
                onChange={(e) => handleFilterChange("industry", e.target.value)}
                label="Industria"
              >
                <MenuItem value="">Todas las industrias</MenuItem>
                {industries.map((industry) => (
                  <MenuItem key={industry} value={industry}>
                    {industry}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Ubicación */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Ubicación"
              value={filters.location}
              onChange={(e) => handleFilterChange("location", e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationIcon />
                  </InputAdornment>
                ),
              }}
              placeholder="Ej: Bogotá, Medellín, Remoto..."
            />
          </Grid>

          {/* Botones de acción */}
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                display: "flex",
                gap: 2,
                justifyContent: "center",
                height: "100%",
                alignItems: "center",
              }}
            >
              <Button variant="outlined" onClick={clearFilters} size="large">
                Limpiar Filtros
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* Lista de perfiles */}
      <Grid container spacing={3}>
        {filteredProfiles.map((profile) => (
          <Grid item xs={12} md={6} lg={4} key={profile.id}>
            <Card
              sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
                "&:hover": {
                  transform: "translateY(-4px)",
                  boxShadow: "0 8px 25px rgba(0,0,0,0.15)",
                },
              }}
            >
              <CardContent sx={{ flexGrow: 1, p: 3 }}>
                {/* Header del perfil */}
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 2,
                    mb: 2,
                  }}
                >
                  <Avatar
                    sx={{
                      backgroundColor: "secondary.main",
                      width: 56,
                      height: 56,
                      fontSize: "1.2rem",
                    }}
                  >
                    {profile.companyName
                      .split(" ")
                      .map((word) => word.charAt(0))
                      .join("")
                      .slice(0, 2)}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {profile.companyName}
                    </Typography>
                    {profile.industry && (
                      <Typography variant="body2" color="text.secondary">
                        {profile.industry}
                      </Typography>
                    )}
                  </Box>
                </Box>

                {/* Descripción */}
                {profile.description && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      lineHeight: 1.5,
                    }}
                  >
                    {profile.description}
                  </Typography>
                )}

                {/* Información adicional */}
                <Box sx={{ mb: 2 }}>
                  {profile.location && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <LocationIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {profile.location}
                      </Typography>
                    </Box>
                  )}
                  {profile.website && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <LanguageIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {profile.website}
                      </Typography>
                    </Box>
                  )}
                  {profile.phone && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <PhoneIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {profile.phone}
                      </Typography>
                    </Box>
                  )}
                </Box>

                {/* Industria */}
                {profile.industry && (
                  <Chip
                    label={profile.industry}
                    color="primary"
                    variant="outlined"
                    size="small"
                    sx={{ mb: 2 }}
                  />
                )}
              </CardContent>

              <CardActions sx={{ p: 3, pt: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    /* Navegar al detalle de la empresa */
                  }}
                >
                  Ver Perfil Completo
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Estado de carga o sin resultados */}
      {isLoading && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            Cargando empresas...
          </Typography>
        </Box>
      )}

      {!isLoading && filteredProfiles.length === 0 && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No se encontraron empresas con los filtros aplicados
          </Typography>
          <Button variant="outlined" onClick={clearFilters} sx={{ mt: 2 }}>
            Limpiar Filtros
          </Button>
        </Box>
      )}

      {/* Contador de resultados */}
      {!isLoading && filteredProfiles.length > 0 && (
        <Box sx={{ textAlign: "center", mt: 4 }}>
          <Typography variant="body2" color="text.secondary">
            Mostrando {filteredProfiles.length} de {profiles.length} empresas
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default CompanyProfilesPage;
