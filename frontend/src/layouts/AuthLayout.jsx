import { Outlet, Link } from "react-router-dom";
import Logo from "../components/Logo";
import { useTheme } from "../hooks/useTheme";
import AuthTopbar from "./auth/AuthTopbar";
import AuthShowcase from "./auth/AuthShowcase";
import "./AuthLayout.css";

const AuthLayout = () => {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="auth-page-shell">
      <AuthTopbar theme={theme} toggleTheme={toggleTheme} />
      <div className="auth-main-grid">
        <AuthShowcase />
        <main className="auth-right-column">
          <div className="auth-card-split">
            <Link to="/landing" className="auth-card-brand" title="Back to Landing Page">
              <Logo size={32} />
              <span>CodeTrack</span>
            </Link>
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AuthLayout;
