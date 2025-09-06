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
  Person as PersonIcon,
  Work as WorkIcon,
  LocationOn as LocationIcon,
  School as SchoolIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import { fetchYouthProfiles } from "../../store/slices/youthSlice";
import { RootState, AppDispatch } from "../../store/store";

const YouthProfilesPage: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const { profiles, isLoading } = useSelector(
    (state: RootState) => state.youth
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [filters, setFilters] = useState({
    categories: [] as string[],
    location: "",
    educationalLevel: "",
    laborAvailability: "",
  });

  useEffect(() => {
    dispatch(fetchYouthProfiles());
  }, [dispatch]);

  const handleFilterChange = (field: string, value: any) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      location: "",
      educationalLevel: "",
      laborAvailability: "",
    });
    setSearchTerm("");
  };

  const jobCategories = [
    "ADMINISTRATION_OFFICE",
    "CUSTOMER_SERVICE_SALES",
    "GASTRONOMY_SERVICES",
    "LOGISTICS_OPERATIONS",
    "TECHNOLOGY_INNOVATION",
    "GENERAL_SERVICES_MAINTENANCE",
    "EDUCATION_SCHOOL_SUPPORT",
    "HEALTH_CARE",
    "ART_CULTURE_RECREATION",
    "CONSTRUCTION",
    "AGRICULTURE",
    "COMMUNICATION_MARKETING",
    "INTERNSHIPS_PRACTICES",
  ];

  const educationalLevels = [
    "PRIMARY",
    "SECONDARY",
    "TECHNICAL",
    "UNIVERSITY",
    "POSTGRADUATE",
  ];

  const laborAvailabilities = [
    "FULL_TIME",
    "PART_TIME",
    "INTERNSHIP",
    "FREELANCE",
    "AVAILABLE_NOW",
  ];

  const getCategoryLabel = (category: string) => {
    const labels: { [key: string]: string } = {
      ADMINISTRATION_OFFICE: "Administración y Oficina",
      CUSTOMER_SERVICE_SALES: "Atención al Cliente y Ventas",
      GASTRONOMY_SERVICES: "Gastronomía y Servicios",
      LOGISTICS_OPERATIONS: "Logística y Operaciones",
      TECHNOLOGY_INNOVATION: "Tecnología e Innovación",
      GENERAL_SERVICES_MAINTENANCE: "Servicios Generales y Mantenimiento",
      EDUCATION_SCHOOL_SUPPORT: "Educación y Apoyo Escolar",
      HEALTH_CARE: "Salud y Cuidado",
      ART_CULTURE_RECREATION: "Arte, Cultura y Recreación",
      CONSTRUCTION: "Construcción",
      AGRICULTURE: "Agricultura",
      COMMUNICATION_MARKETING: "Comunicación y Marketing",
      INTERNSHIPS_PRACTICES: "Pasantías y Prácticas",
    };
    return labels[category] || category;
  };

  const getEducationalLevelLabel = (level: string) => {
    const labels: { [key: string]: string } = {
      PRIMARY: "Primaria",
      SECONDARY: "Secundaria",
      TECHNICAL: "Técnico",
      UNIVERSITY: "Universidad",
      POSTGRADUATE: "Posgrado",
    };
    return labels[level] || level;
  };

  const getLaborAvailabilityLabel = (availability: string) => {
    const labels: { [key: string]: string } = {
      FULL_TIME: "Tiempo Completo",
      PART_TIME: "Medio Tiempo",
      INTERNSHIP: "Pasantía",
      FREELANCE: "Freelance",
      AVAILABLE_NOW: "Disponible Ahora",
    };
    return labels[availability] || availability;
  };

  const getLaborAvailabilityColor = (availability: string) => {
    const colors: { [key: string]: string } = {
      FULL_TIME: "primary",
      PART_TIME: "secondary",
      INTERNSHIP: "success",
      FREELANCE: "warning",
      AVAILABLE_NOW: "error",
    };
    return colors[availability] || "default";
  };

  // Filtrar perfiles basado en búsqueda y filtros
  const filteredProfiles = profiles.filter((profile) => {
    const matchesSearch =
      searchTerm === "" ||
      profile.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.storytelling?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      profile.location?.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesCategories =
      filters.categories.length === 0 ||
      filters.categories.some((cat) => profile.categories.includes(cat));

    const matchesLocation =
      filters.location === "" ||
      profile.location?.toLowerCase().includes(filters.location.toLowerCase());

    const matchesEducationalLevel =
      filters.educationalLevel === "" ||
      profile.educationalLevel === filters.educationalLevel;

    const matchesLaborAvailability =
      filters.laborAvailability === "" ||
      profile.laborAvailability === filters.laborAvailability;

    return (
      matchesSearch &&
      matchesCategories &&
      matchesLocation &&
      matchesEducationalLevel &&
      matchesLaborAvailability
    );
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
          Perfiles de Jóvenes
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Descubre jóvenes talentosos disponibles para oportunidades laborales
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
              label="Buscar perfiles"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              placeholder="Ej: Nombre, habilidades, ubicación..."
            />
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

          {/* Categorías */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Categorías de Interés</InputLabel>
              <Select
                multiple
                value={filters.categories}
                onChange={(e) =>
                  handleFilterChange("categories", e.target.value)
                }
                label="Categorías de Interés"
                renderValue={(selected) => (
                  <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                    {selected.map((value) => (
                      <Chip
                        key={value}
                        label={getCategoryLabel(value)}
                        size="small"
                      />
                    ))}
                  </Box>
                )}
              >
                {jobCategories.map((category) => (
                  <MenuItem key={category} value={category}>
                    {getCategoryLabel(category)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Nivel Educativo */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Nivel Educativo</InputLabel>
              <Select
                value={filters.educationalLevel}
                onChange={(e) =>
                  handleFilterChange("educationalLevel", e.target.value)
                }
                label="Nivel Educativo"
              >
                <MenuItem value="">Todos los niveles</MenuItem>
                {educationalLevels.map((level) => (
                  <MenuItem key={level} value={level}>
                    {getEducationalLevelLabel(level)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Disponibilidad Laboral */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Disponibilidad Laboral</InputLabel>
              <Select
                value={filters.laborAvailability}
                onChange={(e) =>
                  handleFilterChange("laborAvailability", e.target.value)
                }
                label="Disponibilidad Laboral"
              >
                <MenuItem value="">Todas las disponibilidades</MenuItem>
                {laborAvailabilities.map((availability) => (
                  <MenuItem key={availability} value={availability}>
                    {getLaborAvailabilityLabel(availability)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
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
                      backgroundColor: "primary.main",
                      width: 56,
                      height: 56,
                      fontSize: "1.5rem",
                    }}
                  >
                    {profile.firstName.charAt(0)}
                    {profile.lastName.charAt(0)}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {profile.firstName} {profile.lastName}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {profile.user.email}
                    </Typography>
                  </Box>
                </Box>

                {/* Información del perfil */}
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
                  {profile.educationalLevel && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <SchoolIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {getEducationalLevelLabel(profile.educationalLevel)}
                      </Typography>
                    </Box>
                  )}
                  {profile.laborAvailability && (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        gap: 1,
                        mb: 1,
                      }}
                    >
                      <WorkIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {getLaborAvailabilityLabel(profile.laborAvailability)}
                      </Typography>
                    </Box>
                  )}
                </Box>

                {/* Storytelling */}
                {profile.storytelling && (
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{
                      mb: 2,
                      display: "-webkit-box",
                      WebkitLineClamp: 3,
                      WebkitBoxOrient: "vertical",
                      overflow: "hidden",
                      fontStyle: "italic",
                    }}
                  >
                    "{profile.storytelling}"
                  </Typography>
                )}

                {/* Categorías */}
                <Box sx={{ mb: 2 }}>
                  {profile.categories.slice(0, 3).map((category) => (
                    <Chip
                      key={category}
                      label={getCategoryLabel(category)}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  ))}
                  {profile.categories.length > 3 && (
                    <Chip
                      label={`+${profile.categories.length - 3}`}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  )}
                </Box>

                {/* Disponibilidad laboral */}
                {profile.laborAvailability && (
                  <Chip
                    label={getLaborAvailabilityLabel(profile.laborAvailability)}
                    color={
                      getLaborAvailabilityColor(
                        profile.laborAvailability
                      ) as any
                    }
                    variant="filled"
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
                    /* Navegar al detalle del perfil */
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
            Cargando perfiles...
          </Typography>
        </Box>
      )}

      {!isLoading && filteredProfiles.length === 0 && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No se encontraron perfiles con los filtros aplicados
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
            Mostrando {filteredProfiles.length} de {profiles.length} perfiles
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default YouthProfilesPage;
