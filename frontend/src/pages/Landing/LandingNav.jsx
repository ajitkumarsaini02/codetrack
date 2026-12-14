import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, Sun, Moon } from "lucide-react";
import Logo from "../../components/Logo";

const LandingNav = ({ isAuthenticated, theme, toggleTheme }) => {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="landing-nav-wrapper">
      <div className="landing-nav-container">
        <Link to="/landing" className="landing-brand">
          <Logo size={30} />
          <span className="landing-brand-text">CodeTrack</span>
          <span className="landing-brand-badge">PRO</span>
        </Link>

        <nav className="landing-nav-links">
          <a href="#features" className="nav-link">Features</a>
          <a href="#sheets" className="nav-link">Curated Sheets</a>
          <a href="#platforms" className="nav-link">Platforms</a>
          <a href="#how-it-works" className="nav-link">How It Works</a>
          <a href="#faq" className="nav-link">FAQ</a>
        </nav>

        <div className="landing-nav-actions">
          <button
            type="button"
            className="landing-theme-toggle"
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {isAuthenticated ? (
            <button type="button" className="button button-primary landing-cta-btn" onClick={() => navigate("/dashboard")}>
              Go to Dashboard <ArrowRight size={16} />
            </button>
          ) : (
            <>
              <Link to="/login" className="landing-login-btn">Sign In</Link>
              <Link to="/register" className="button button-primary landing-cta-btn">
                Get Started Free <ArrowRight size={16} />
              </Link>
            </>
          )}

          <button
            type="button"
            className="landing-mobile-toggle"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="landing-mobile-menu">
          <a href="#features" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Features</a>
          <a href="#sheets" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Curated Sheets</a>
          <a href="#platforms" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">Platforms</a>
          <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">How It Works</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)} className="mobile-nav-link">FAQ</a>
          <div className="mobile-nav-auth">
            {isAuthenticated ? (
              <Link to="/dashboard" className="button button-primary mobile-btn" onClick={() => setMobileMenuOpen(false)}>Go to Dashboard →</Link>
            ) : (
              <>
                <Link to="/login" className="button button-secondary mobile-btn" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
                <Link to="/register" className="button button-primary mobile-btn" onClick={() => setMobileMenuOpen(false)}>Create Free Account →</Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default LandingNav;
