import { Link } from "react-router-dom";
import { ExternalLink } from "lucide-react";
import Logo from "../../components/Logo";

const LandingFooter = ({ isAuthenticated }) => (
  <footer className="landing-footer">
    <div className="landing-footer-container">
      <div className="footer-brand-col">
        <div className="footer-brand">
          <Logo size={26} />
          <span>CodeTrack</span>
          <span className="landing-brand-badge">PRO</span>
        </div>
        <p className="footer-desc">
          The unified developer workspace for competitive programming practice, contest rating
          tracking, and curated DSA roadmap mastery.
        </p>
        <div className="footer-tech-stack">
          <span className="tech-badge">React 19</span>
          <span className="tech-badge">Node.js</span>
          <span className="tech-badge">Express</span>
          <span className="tech-badge">MongoDB</span>
          <span className="tech-badge">Vite</span>
        </div>
      </div>

      <div className="footer-links-col">
        <h4>Workspace</h4>
        <Link to={isAuthenticated ? "/dashboard" : "/login"}>Dashboard</Link>
        <Link to="/sheets">Curated DSA Sheets</Link>
        <Link to={isAuthenticated ? "/problems" : "/login"}>Problem Tracker</Link>
        <Link to={isAuthenticated ? "/leaderboard" : "/login"}>Leaderboard</Link>
      </div>

      <div className="footer-links-col">
        <h4>Account</h4>
        <Link to="/login">Sign In</Link>
        <Link to="/register">Create Account</Link>
        <Link to={isAuthenticated ? "/profile" : "/login"}>Profile</Link>
        <Link to={isAuthenticated ? "/settings" : "/login"}>Settings</Link>
      </div>

      <div className="footer-links-col">
        <h4>Resources</h4>
        <a href="https://github.com/ajitkumarsaini02/codetrack" target="_blank" rel="noreferrer">
          GitHub Repository <ExternalLink size={12} className="inline-ext" />
        </a>
        <a href="#features">Features Guide</a>
        <a href="#faq">FAQ</a>
        <a href="#platforms">Supported Platforms</a>
      </div>
    </div>

    <div className="footer-bottom">
      <p>© {new Date().getFullYear()} CodeTrack. Built with Royal Violet, Indigo Bloom &amp; Sky Surge.</p>
      <div className="footer-bottom-links">
        <span>Free &amp; Open Source</span>
        <span>•</span>
        <span>MIT License</span>
      </div>
    </div>
  </footer>
);

export default LandingFooter;
