import { landingFeatures } from "./landingData";

const LandingFeatures = () => (
  <>
    <section id="features" className="landing-section features-section">
      <div className="section-header">
        <span className="section-badge">CORE FEATURES</span>
        <h2 className="section-title">Built For Engineers Who Code Daily</h2>
        <p className="section-subtitle">
          Every feature is designed around deliberate practice, speed, and clean ergonomics.
        </p>
      </div>

      <div className="features-bento-grid">
        {landingFeatures.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="feature-bento-card">
              <div className="feature-icon-wrapper"><Icon size={24} /></div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.description}</p>
            </div>
          );
        })}
      </div>
    </section>

    <section id="how-it-works" className="landing-section steps-section">
      <div className="section-header">
        <span className="section-badge">WORKFLOW</span>
        <h2 className="section-title">Up and Running in 30 Seconds</h2>
        <p className="section-subtitle">Simple, frictionless setup with zero password requirements.</p>
      </div>

      <div className="steps-container">
        <div className="step-card">
          <div className="step-number">01</div>
          <h3 className="step-title">Create Free Account</h3>
          <p className="step-desc">Sign up in seconds. You can also explore curated sheets immediately as a guest.</p>
        </div>
        <div className="step-card">
          <div className="step-number">02</div>
          <h3 className="step-title">Link Public Handles</h3>
          <p className="step-desc">Enter your LeetCode, Codeforces, CodeChef, and GeeksforGeeks handles under Connected Platforms.</p>
        </div>
        <div className="step-card">
          <div className="step-number">03</div>
          <h3 className="step-title">Track, Practice &amp; Dominate</h3>
          <p className="step-desc">Hit your daily goals, track your rating curves, and systematically conquer the curated sheets.</p>
        </div>
      </div>
    </section>
  </>
);

export default LandingFeatures;
