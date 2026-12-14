import { Code2, CheckCircle2 } from "lucide-react";
import { landingPlatforms } from "./landingData";

const LandingPlatforms = () => (
  <section id="platforms" className="landing-section platforms-section">
    <div className="section-header">
      <span className="section-badge">PLATFORM INTEGRATIONS</span>
      <h2 className="section-title">All Your Competitive Profiles In One Place</h2>
      <p className="section-subtitle">
        Link your public usernames once. CodeTrack fetches your solved problems, contest ratings,
        and submission streaks automatically.
      </p>
    </div>

    <div className="platforms-grid">
      {landingPlatforms.map((plat) => (
        <div key={plat.id} className="platform-landing-card">
          <div className="plat-card-header">
            <div className="plat-icon-box" style={{ backgroundColor: plat.bgSubtle, color: plat.color }}>
              <Code2 size={24} />
            </div>
            <div>
              <h3 className="plat-name">{plat.name}</h3>
              <span className="plat-tagline">{plat.tagline}</span>
            </div>
          </div>
          <p className="plat-desc">{plat.description}</p>
          <div className="plat-features-list">
            {plat.features.map((feat, i) => (
              <div key={i} className="plat-feat-item">
                <CheckCircle2 size={15} style={{ color: plat.color }} />
                <span>{feat}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default LandingPlatforms;
