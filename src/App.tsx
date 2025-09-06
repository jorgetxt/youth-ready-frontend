import React from "react";
import { Routes, Route } from "react-router-dom";
import { Box, Container } from "@mui/material";
import { useSelector } from "react-redux";
import { RootState } from "./store/store";
import Layout from "./components/Layout/Layout";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/Auth/LoginPage";
import RegisterPage from "./pages/Auth/RegisterPage";
import YouthDashboard from "./pages/Youth/YouthDashboard";
import CompanyDashboard from "./pages/Company/CompanyDashboard";
import AdminDashboard from "./pages/Admin/AdminDashboard";
import JobsPage from "./pages/Jobs/JobsPage";
import YouthProfilesPage from "./pages/Youth/YouthProfilesPage";
import CompanyProfilesPage from "./pages/Company/CompanyProfilesPage";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

function App() {
  const { isAuthenticated, user } = useSelector(
    (state: RootState) => state.auth
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <Layout>
        <Container maxWidth="xl" sx={{ py: 3 }}>
          <Routes>
            {/* Rutas públicas */}
            <Route path="/" element={<HomePage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />

            {/* Rutas protegidas para jóvenes */}
            <Route
              path="/youth/*"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  userRole={user?.role}
                  allowedRoles={["YOUTH"]}
                >
                  <Routes>
                    <Route path="/" element={<YouthDashboard />} />
                    <Route path="/profile" element={<YouthDashboard />} />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* Rutas protegidas para empresas */}
            <Route
              path="/company/*"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  userRole={user?.role}
                  allowedRoles={["COMPANY"]}
                >
                  <Routes>
                    <Route path="/" element={<CompanyDashboard />} />
                    <Route path="/profile" element={<CompanyDashboard />} />
                    <Route path="/jobs" element={<JobsPage />} />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* Rutas protegidas para administradores */}
            <Route
              path="/admin/*"
              element={
                <ProtectedRoute
                  isAuthenticated={isAuthenticated}
                  userRole={user?.role}
                  allowedRoles={["ADMIN"]}
                >
                  <Routes>
                    <Route path="/" element={<AdminDashboard />} />
                    <Route
                      path="/youth-profiles"
                      element={<YouthProfilesPage />}
                    />
                    <Route
                      path="/company-profiles"
                      element={<CompanyProfilesPage />}
                    />
                  </Routes>
                </ProtectedRoute>
              }
            />

            {/* Rutas públicas para explorar */}
            <Route path="/jobs" element={<JobsPage />} />
            <Route path="/youth-profiles" element={<YouthProfilesPage />} />
            <Route path="/companies" element={<CompanyProfilesPage />} />

            {/* Ruta 404 */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Container>
      </Layout>
    </Box>
  );
}

export default App;
