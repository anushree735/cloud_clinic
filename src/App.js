import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import PrivateRoute from "./components/PrivateRoute";
import { AuthProvider } from "./contexts/AuthContext";
import BookAppointment from "./pages/BookAppointment";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import EMRPage from "./pages/EMRPage";
import Navbar from "./components/Navbar";
import { ThemeProvider, createTheme } from "@mui/material/styles";
import Profile from "./pages/Profile";

// Optional: Add this empty component in src/pages/NotFound.js if you want a 404 page
// export default function NotFound() { return <h2>404 - Page Not Found</h2>; }

const theme = createTheme();

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        <AuthProvider>
          <Navbar />

          <Routes>
            {/* Public Routes */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* Root Dashboard accessible by all logged-in users */}
            <Route
              path="/"
              element={
                <PrivateRoute>
                  <Dashboard />
                </PrivateRoute>
              }
            />

            {/* Patient-only routes */}
            <Route
              path="/book"
              element={
                <PrivateRoute allowedRoles={["patient"]}>
                  <BookAppointment />
                </PrivateRoute>
              }
            />
            <Route
              path="/patient"
              element={
                <PrivateRoute allowedRoles={["patient"]}>
                  <PatientDashboard />
                </PrivateRoute>
              }
            />

            {/* Doctor-only routes */}
            <Route
              path="/doctor"
              element={
                <PrivateRoute allowedRoles={["doctor"]}>
                  <DoctorDashboard />
                </PrivateRoute>
              }
            />
            <Route
              path="/emr/:id"
              element={
                <PrivateRoute allowedRoles={["doctor"]}>
                  <EMRPage />
                </PrivateRoute>
              }
            />

            {/* Profile for all logged-in users */}
            <Route
              path="/profile"
              element={
                <PrivateRoute>
                  <Profile />
                </PrivateRoute>
              }
            />

            {/* Optional: 404 Not Found Route */}
            {/* <Route path="*" element={<NotFound />} /> */}
          </Routes>
        </AuthProvider>
      </Router>
    </ThemeProvider>
  );
}

export default App;
