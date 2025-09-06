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
  IconButton,
  useTheme,
} from "@mui/material";
import {
  Search as SearchIcon,
  Work as WorkIcon,
  Business as BusinessIcon,
  LocationOn as LocationIcon,
  Schedule as ScheduleIcon,
  FilterList as FilterIcon,
} from "@mui/icons-material";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchJobs,
  searchJobs,
  setFilters,
} from "../../store/slices/jobsSlice";
import { RootState, AppDispatch } from "../../store/store";

const JobsPage: React.FC = () => {
  const theme = useTheme();
  const dispatch = useDispatch<AppDispatch>();
  const { jobs, isLoading, filters } = useSelector(
    (state: RootState) => state.jobs
  );

  const [searchTerm, setSearchTerm] = useState("");
  const [localFilters, setLocalFilters] = useState({
    categories: [] as string[],
    location: "",
    jobType: "",
  });

  useEffect(() => {
    dispatch(fetchJobs());
  }, [dispatch]);

  const handleSearch = () => {
    dispatch(
      searchJobs({
        categories: localFilters.categories,
        location: localFilters.location,
        jobType: localFilters.jobType,
        searchTerm: searchTerm.trim(), // Incluir el término de búsqueda
      })
    );
  };

  const handleFilterChange = (field: string, value: any) => {
    setLocalFilters((prev) => ({ ...prev, [field]: value }));
  };

  const handleApplyFilters = () => {
    dispatch(setFilters(localFilters));
    handleSearch();
  };

  const clearFilters = () => {
    setSearchTerm(""); // Limpiar también el término de búsqueda
    setLocalFilters({
      categories: [],
      location: "",
      jobType: "",
    });
    dispatch(
      setFilters({
        categories: [],
        location: "",
        jobType: "",
      })
    );
    dispatch(fetchJobs());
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

  const jobTypes = [
    "FULL_TIME",
    "PART_TIME",
    "INTERNSHIP",
    "FREELANCE",
    "TEMPORARY",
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

  const getJobTypeLabel = (type: string) => {
    const labels: { [key: string]: string } = {
      FULL_TIME: "Tiempo Completo",
      PART_TIME: "Medio Tiempo",
      INTERNSHIP: "Pasantía",
      FREELANCE: "Freelance",
      TEMPORARY: "Temporal",
    };
    return labels[type] || type;
  };

  const getJobTypeColor = (type: string) => {
    const colors: { [key: string]: string } = {
      FULL_TIME: "primary",
      PART_TIME: "secondary",
      INTERNSHIP: "success",
      FREELANCE: "warning",
      TEMPORARY: "info",
    };
    return colors[type] || "default";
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
          Ofertas de Empleo
        </Typography>
        <Typography
          variant="h6"
          color="text.secondary"
          sx={{ fontWeight: 400 }}
        >
          Encuentra las mejores oportunidades laborales adaptadas a tu perfil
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
              label="Buscar empleos"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon />
                  </InputAdornment>
                ),
              }}
              placeholder="Ej: Desarrollador, Marketing, Administración..."
            />
          </Grid>

          {/* Ubicación */}
          <Grid item xs={12} md={6}>
            <TextField
              fullWidth
              label="Ubicación"
              value={localFilters.location}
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
              <InputLabel>Categorías</InputLabel>
              <Select
                multiple
                value={localFilters.categories}
                onChange={(e) =>
                  handleFilterChange("categories", e.target.value)
                }
                label="Categorías"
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

          {/* Tipo de empleo */}
          <Grid item xs={12} md={6}>
            <FormControl fullWidth>
              <InputLabel>Tipo de Empleo</InputLabel>
              <Select
                value={localFilters.jobType}
                onChange={(e) => handleFilterChange("jobType", e.target.value)}
                label="Tipo de Empleo"
              >
                <MenuItem value="">Todos los tipos</MenuItem>
                {jobTypes.map((type) => (
                  <MenuItem key={type} value={type}>
                    {getJobTypeLabel(type)}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>

          {/* Botones de acción */}
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 2, justifyContent: "center" }}>
              <Button
                variant="contained"
                onClick={handleApplyFilters}
                startIcon={<SearchIcon />}
                size="large"
              >
                Aplicar Filtros
              </Button>
              <Button variant="outlined" onClick={clearFilters} size="large">
                Limpiar Filtros
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Card>

      {/* Lista de empleos */}
      <Grid container spacing={3}>
        {jobs.map((job) => (
          <Grid item xs={12} md={6} lg={4} key={job.id}>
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
                {/* Header del empleo */}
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
                      width: 48,
                      height: 48,
                    }}
                  >
                    <WorkIcon />
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
                      {job.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {job.company.companyName}
                    </Typography>
                  </Box>
                </Box>

                {/* Descripción */}
                <Typography
                  variant="body2"
                  color="text.secondary"
                  sx={{
                    mb: 2,
                    display: "-webkit-box",
                    WebkitLineClamp: 3,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                  }}
                >
                  {job.description}
                </Typography>

                {/* Información adicional */}
                <Box sx={{ mb: 2 }}>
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
                      {job.location}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      mb: 1,
                    }}
                  >
                    <ScheduleIcon
                      sx={{ fontSize: 16, color: "text.secondary" }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {getJobTypeLabel(job.jobType)}
                    </Typography>
                  </Box>
                  {job.salary && (
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <WorkIcon
                        sx={{ fontSize: 16, color: "text.secondary" }}
                      />
                      <Typography variant="body2" color="text.secondary">
                        {job.salary}
                      </Typography>
                    </Box>
                  )}
                </Box>

                {/* Categorías */}
                <Box sx={{ mb: 2 }}>
                  {job.categories.slice(0, 3).map((category) => (
                    <Chip
                      key={category}
                      label={getCategoryLabel(category)}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  ))}
                  {job.categories.length > 3 && (
                    <Chip
                      label={`+${job.categories.length - 3}`}
                      size="small"
                      variant="outlined"
                      sx={{ mr: 0.5, mb: 0.5 }}
                    />
                  )}
                </Box>

                {/* Tipo de empleo */}
                <Chip
                  label={getJobTypeLabel(job.jobType)}
                  color={getJobTypeColor(job.jobType) as any}
                  variant="filled"
                  size="small"
                  sx={{ mb: 2 }}
                />
              </CardContent>

              <CardActions sx={{ p: 3, pt: 0 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => {
                    /* Navegar al detalle del empleo */
                  }}
                >
                  Ver Detalles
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
            Cargando empleos...
          </Typography>
        </Box>
      )}

      {!isLoading && jobs.length === 0 && (
        <Box sx={{ textAlign: "center", py: 4 }}>
          <Typography variant="h6" color="text.secondary">
            No se encontraron empleos con los filtros aplicados
          </Typography>
          <Button variant="outlined" onClick={clearFilters} sx={{ mt: 2 }}>
            Limpiar Filtros
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default JobsPage;
