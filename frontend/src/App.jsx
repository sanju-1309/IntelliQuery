import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
} from "react-router-dom";
import { useState, useEffect } from "react";
import "./index.css";
import { authAPI } from "./utils/api";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Dashboard from "./pages/Dashboard";
import DataSourceSetup from "./pages/DataSourceSetup";
import QueryPage from "./pages/QueryPage";
import NotFound from "./pages/NotFound";

function AppContent({ isAuthenticated, handleLogin, handleLogout }) {
  const location = useLocation();
  const hideFooter =
    location.pathname.includes("/datasource/") &&
    location.pathname.includes("/query");
  const hideNavbar =
    location.pathname.includes("/datasource/") &&
    location.pathname.includes("/query");

  return (
    <div className="flex flex-col min-h-screen bg-black">
      {!hideNavbar && (
        <Navbar isAuthenticated={isAuthenticated} onLogout={handleLogout} />
      )}
      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home isAuthenticated={isAuthenticated} />} />
          <Route path="/login" element={<Login onLogin={handleLogin} />} />
          <Route path="/register" element={<Register onLogin={handleLogin} />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <Dashboard />
              </ProtectedRoute>
            }
          />
          <Route
            path="/datasource/:type/setup"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <DataSourceSetup />
              </ProtectedRoute>
            }
          />
          <Route
            path="/datasource/:type/query"
            element={
              <ProtectedRoute isAuthenticated={isAuthenticated}>
                <QueryPage />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Verify authentication with backend
    const checkAuth = async () => {
      try {
        const response = await authAPI.getCurrentUser();
        if (response.status === 200 && response.data) {
          setIsAuthenticated(true);
          // Update localStorage with current user data
          localStorage.setItem("user", JSON.stringify(response.data));
        }
      } catch {
        // Not authenticated or cookie expired
        setIsAuthenticated(false);
        localStorage.removeItem("user");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, []);

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleLogout = async () => {
    try {
      await authAPI.logout();
    } catch {
      // Ignore errors during logout
    } finally {
      localStorage.removeItem("user");
      setIsAuthenticated(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-yellow-500"></div>
      </div>
    );
  }

  return (
    <Router>
      <AppContent
        isAuthenticated={isAuthenticated}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
      />
    </Router>
  );
}

export default App;
