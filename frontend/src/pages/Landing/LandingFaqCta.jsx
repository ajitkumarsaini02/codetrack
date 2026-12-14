import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronDown, ChevronUp } from "lucide-react";
import { landingFaqs } from "./landingData";

const LandingFaqCta = ({ isAuthenticated }) => {
  const [activeFaq, setActiveFaq] = useState(null);

  return (
    <>
      <section id="faq" className="landing-section faq-section">
        <div className="section-header">
          <span className="section-badge">FREQUENTLY ASKED QUESTIONS</span>
          <h2 className="section-title">Got Questions? We Have Answers.</h2>
        </div>

        <div className="faq-container">
          {landingFaqs.map((item, index) => {
            const isOpen = activeFaq === index;
            return (
              <div
                key={index}
                className={`faq-item ${isOpen ? "open" : ""}`}
                onClick={() => setActiveFaq((prev) => (prev === index ? null : index))}
              >
                <div className="faq-question-row">
                  <h4 className="faq-question">{item.q}</h4>
                  <button type="button" className="faq-toggle-btn" aria-label="Toggle FAQ answer">
                    {isOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </button>
                </div>
                {isOpen && <p className="faq-answer">{item.a}</p>}
              </div>
            );
          })}
        </div>
      </section>

      <section className="landing-cta-banner">
        <div className="cta-banner-content">
          <span className="cta-chip">Ready to Start?</span>
          <h2 className="cta-title">Take Control of Your DSA &amp; Competitive Journey</h2>
          <p className="cta-subtitle">
            Join developers building consistency, tracking their progress, and landing top engineering roles.
          </p>
          <div className="cta-actions">
            <Link to={isAuthenticated ? "/dashboard" : "/register"} className="button button-primary cta-btn-main">
              <span>{isAuthenticated ? "Go to Dashboard" : "Create Free Account"}</span>
              <ArrowRight size={18} />
            </Link>
            <Link to="/sheets" className="button button-secondary cta-btn-secondary">
              <span>Practice Sheets as Guest</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default LandingFaqCta;
