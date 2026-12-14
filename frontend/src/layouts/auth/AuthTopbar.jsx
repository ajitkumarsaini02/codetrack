import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";
import Logo from "../../components/Logo";

const AuthTopbar = ({ theme, toggleTheme }) => {
  const isDark = theme === "dark";
  return (
    <header className="auth-topbar">
      <Link to="/landing" className="auth-topbar-brand">
        <Logo size={30} />
        <span>
          Code<span className="auth-topbar-brand-accent">Track</span>
        </span>
      </Link>

      <nav className="auth-topbar-nav">
        <Link to="/landing" className="auth-topbar-link active">Home</Link>
        <Link to="/sheets" className="auth-topbar-link">DSA Sheets</Link>
        <Link to="/leaderboard" className="auth-topbar-link">Leaderboard</Link>
        <a href="/landing#features" className="auth-topbar-link">Features</a>
      </nav>

      <button
        type="button"
        className="auth-theme-pill"
        onClick={toggleTheme}
        aria-label="Toggle light and dark theme"
        title={`Switch to ${isDark ? "light" : "dark"} mode`}
      >
        <span className={`auth-theme-pill-option${!isDark ? " active" : ""}`}>
          <Sun size={14} />
        </span>
        <span className={`auth-theme-pill-option${isDark ? " active" : ""}`}>
          <Moon size={14} />
        </span>
      </button>
    </header>
  );
};

export default AuthTopbar;
