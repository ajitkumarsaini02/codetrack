import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import LandingNav from "./LandingNav";
import LandingHero from "./LandingHero";
import LandingPlatforms from "./LandingPlatforms";
import LandingSheets from "./LandingSheets";
import LandingFeatures from "./LandingFeatures";
import LandingFaqCta from "./LandingFaqCta";
import LandingFooter from "./LandingFooter";
import "./Landing.css";

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="landing-page">
      <LandingNav isAuthenticated={isAuthenticated} theme={theme} toggleTheme={toggleTheme} />
      <LandingHero isAuthenticated={isAuthenticated} />
      <LandingPlatforms />
      <LandingSheets />
      <LandingFeatures />
      <LandingFaqCta isAuthenticated={isAuthenticated} />
      <LandingFooter isAuthenticated={isAuthenticated} />
    </div>
  );
};

export default Landing;
