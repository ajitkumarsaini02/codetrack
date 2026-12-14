import { Link } from "react-router-dom";
import { ArrowRight, Layers, Sparkles, Check, RefreshCw } from "lucide-react";
import LandingHeroChart from "./LandingHeroChart";

const LandingHero = ({ isAuthenticated }) => (
  <section className="landing-hero">
    <div className="landing-hero-content">
      <div className="landing-hero-chip">
        <Sparkles size={14} className="chip-sparkle" />
        <span>The Unified Competitive Programming Workspace</span>
      </div>
      <h1 className="landing-hero-title">
        Track Practice. Build Consistency.
        <span className="gradient-highlight"> Dominate DSA.</span>
      </h1>
      <p className="landing-hero-subtitle">
        Connect your <strong>LeetCode, Codeforces, CodeChef, and GeeksforGeeks</strong> profiles
        into one sleek dashboard. Master 1,440+ curated roadmap questions, monitor daily streaks,
        and visualize contest ratings with zero friction.
      </p>

      <div className="landing-hero-cta-group">
        <Link to={isAuthenticated ? "/dashboard" : "/register"} className="button button-primary hero-btn-main">
          <span>{isAuthenticated ? "Open Your Dashboard" : "Start Tracking Free"}</span>
          <ArrowRight size={18} />
        </Link>
        <Link to="/sheets" className="button button-secondary hero-btn-secondary">
          <Layers size={18} />
          <span>Explore Curated Sheets</span>
        </Link>
      </div>

      <div className="landing-hero-trust-bar">
        <div className="trust-item"><Check size={16} className="trust-check" /><span>1,447+ Curated Problems</span></div>
        <div className="trust-item"><Check size={16} className="trust-check" /><span>4+ Platforms Synced</span></div>
        <div className="trust-item"><Check size={16} className="trust-check" /><span>Zero Passwords Required</span></div>
        <div className="trust-item"><Check size={16} className="trust-check" /><span>100% Free Forever</span></div>
      </div>
    </div>

    <div className="landing-hero-preview-wrapper">
      <div className="hero-preview-browser">
        <div className="browser-header">
          <div className="browser-dots"><span className="dot dot-red" /><span className="dot dot-yellow" /><span className="dot dot-green" /></div>
          <div className="browser-address"><span>codetrack.dev/dashboard</span></div>
          <div className="browser-actions"><span className="browser-badge">LIVE DASHBOARD</span></div>
        </div>

        <div className="browser-screen">
          <div className="mock-dashboard">
            <div className="mock-dash-header">
              <div>
                <h3 className="mock-welcome">Welcome back, Developer</h3>
                <p className="mock-sub">Track your coding journey and real-time DSA progress.</p>
              </div>
              <div className="mock-sync-pill"><RefreshCw size={13} className="spin-slow" /><span>Platforms Synced</span></div>
            </div>

            <div className="mock-kpi-grid">
              <div className="mock-kpi-card"><span className="mock-kpi-label">PROBLEMS SOLVED</span><strong className="mock-kpi-val">203</strong><span className="mock-kpi-sub">Total problems completed</span></div>
              <div className="mock-kpi-card"><span className="mock-kpi-label">CONTEST RATING</span><strong className="mock-kpi-val rating">1,842</strong><span className="mock-kpi-sub">Codeforces Specialist</span></div>
              <div className="mock-kpi-card"><span className="mock-kpi-label">DSA SHEET SOLVED</span><strong className="mock-kpi-val sheets">199</strong><span className="mock-kpi-sub">Curated LeetCode catalog</span></div>
              <div className="mock-kpi-card"><span className="mock-kpi-label">DAILY GOAL</span><strong className="mock-kpi-val goal">2 / 2</strong><span className="mock-kpi-sub">Goal completed today! 🎉</span></div>
            </div>

            <div className="mock-panels-split">
              <LandingHeroChart />
              <div className="mock-panel mock-dsa">
                <div className="mock-panel-title"><h4>DSA Progress Tracker</h4><span className="mock-dsa-badge">203 SOLVED</span></div>
                <div className="mock-dsa-bars">
                  <div className="dsa-bar-row"><div className="dsa-bar-meta"><span>Easy</span><strong>120 / 850</strong></div><div className="dsa-track"><div className="dsa-fill easy" style={{ width: "35%" }} /></div></div>
                  <div className="dsa-bar-row"><div className="dsa-bar-meta"><span>Medium</span><strong>70 / 1,750</strong></div><div className="dsa-track"><div className="dsa-fill medium" style={{ width: "22%" }} /></div></div>
                  <div className="dsa-bar-row"><div className="dsa-bar-meta"><span>Hard</span><strong>13 / 750</strong></div><div className="dsa-track"><div className="dsa-fill hard" style={{ width: "12%" }} /></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default LandingHero;
