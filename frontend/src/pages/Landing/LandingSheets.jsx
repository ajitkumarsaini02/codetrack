import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const LandingSheets = () => (
  <section id="sheets" className="landing-section sheets-section">
    <div className="section-header">
      <span className="section-badge">CURATED ROADMAPS</span>
      <h2 className="section-title">Structured Practice. Zero Guesswork.</h2>
      <p className="section-subtitle">
        Stop searching across random tutorials. Practice with two production-grade, sequentially
        organized roadmap sheets designed for technical interviews and competitive ladders.
      </p>
    </div>

    <div className="sheets-showcase-grid">
      <div className="sheet-showcase-card leetcode">
        <div className="sheet-showcase-top">
          <span className="sheet-platform-pill leetcode">LEETCODE</span>
          <span className="sheet-phase-tag">22 Sequential Phases</span>
        </div>
        <h3 className="sheet-showcase-title">LeetCode DSA Mastery Sheet</h3>
        <p className="sheet-showcase-desc">
          Comprehensive curated roadmap covering all 115 sequential DSA topics, with exactly 10
          questions baseline per topic and full coverage of unique interview problems.
        </p>
        <div className="sheet-showcase-stats">
          <div className="stat-box"><span className="stat-label">Curated Questions</span><strong className="stat-value">947</strong></div>
          <div className="stat-box"><span className="stat-label">Topic Coverage</span><strong className="stat-value">115 Topics</strong></div>
          <div className="stat-box"><span className="stat-label">Progress Tracking</span><strong className="stat-value">Real-Time</strong></div>
        </div>
        <Link to="/sheets" className="button button-primary sheet-action-btn">
          <span>Start LeetCode Sheet</span>
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="sheet-showcase-card codeforces">
        <div className="sheet-showcase-top">
          <span className="sheet-platform-pill codeforces">CODEFORCES</span>
          <span className="sheet-phase-tag">22 Rating Ladders</span>
        </div>
        <h3 className="sheet-showcase-title">Codeforces DSA Mastery Sheet</h3>
        <p className="sheet-showcase-desc">
          Topic-wise curated Codeforces problems organized by strict rating ladders (★ 800 to 2600),
          preparing you to advance through Div 3, Div 2, and Div 1 contests.
        </p>
        <div className="sheet-showcase-stats">
          <div className="stat-box"><span className="stat-label">Curated Questions</span><strong className="stat-value">500</strong></div>
          <div className="stat-box"><span className="stat-label">Rating Ladders</span><strong className="stat-value">★ 800–2600</strong></div>
          <div className="stat-box"><span className="stat-label">Progress Tracking</span><strong className="stat-value">Real-Time</strong></div>
        </div>
        <Link to="/sheets" className="button button-primary sheet-action-btn codeforces">
          <span>Start Codeforces Sheet</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  </section>
);

export default LandingSheets;
