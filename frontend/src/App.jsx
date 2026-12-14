import { lazy, Suspense, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import { ThemeProvider } from "./context/ThemeContext";
import { useAuth } from "./hooks/useAuth";
import { warmUpServer } from "./services/api";

import MainLayout from "./layouts/MainLayout";
import BlankLayout from "./layouts/BlankLayout";
import AuthLayout from "./layouts/AuthLayout";

// Route-level code splitting for faster initial load
const Landing = lazy(() => import("./pages/Landing"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Sheets = lazy(() => import("./pages/Sheets"));
const Problems = lazy(() => import("./pages/Problems"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const Profile = lazy(() => import("./pages/Profile"));
const Settings = lazy(() => import("./pages/Settings"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const NotFound = lazy(() => import("./pages/NotFound"));

const PageLoader = ({ text = "Loading..." }) => (
  <div
    className="loading-state"
    style={{
      minHeight: "60vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-secondary)",
    }}
  >
    <p>{text}</p>
  </div>
);

// Root Route: Show Landing for guests; redirect to Dashboard for authenticated users
const RootRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) {
    return <PageLoader text="Loading CodeTrack..." />;
  }

  return isAuthenticated ? <Navigate to="/dashboard" replace /> : <Landing />;
};

// Protected Dashboard Route: Redirect to /login if unauthenticated
const ProtectedDashboard = () => {
  const { isAuthenticated, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return <PageLoader text="Loading your dashboard..." />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return <Dashboard />;
};

const App = () => {
  // Pre-warm backend on app boot so sleeping Render servers wake up early
  useEffect(() => {
    warmUpServer();
  }, []);

  return (
    <AuthProvider>
      <ThemeProvider>
        <Suspense fallback={<PageLoader text="Loading CodeTrack..." />}>
          <Routes>
            {/* Public Root & Dedicated Landing Routes */}
            <Route path="/" element={<RootRoute />} />
            <Route path="/landing" element={<Landing />} />

            {/* Auth routes */}
            <Route element={<AuthLayout />}>
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
            </Route>

            {/* Application routes */}
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<ProtectedDashboard />} />
              <Route path="/sheets" element={<Sheets />} />
              <Route path="/problems" element={<Problems />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/settings" element={<Settings />} />
            </Route>

            {/* 404 fallback */}
            <Route element={<BlankLayout />}>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </Suspense>
      </ThemeProvider>
    </AuthProvider>
  );
};

export default App;
