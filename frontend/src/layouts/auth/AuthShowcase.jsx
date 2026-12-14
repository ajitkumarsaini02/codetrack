import { BarChart3, Code2, Target, TrendingUp } from "lucide-react";
import AuthLaptopPreview from "./AuthLaptopPreview";
import AuthTrustBar from "./AuthTrustBar";

const featureCards = [
  { icon: BarChart3, title: "Track Progress", desc: "Monitor your performance across platforms." },
  { icon: Code2, title: "Multiple Platforms", desc: "LeetCode, CodeChef, Codeforces, GFG & more." },
  { icon: Target, title: "Set Goals", desc: "Build habits, stay consistent." },
  { icon: TrendingUp, title: "Grow Faster", desc: "Turn your effort into results." },
];

const AuthShowcase = () => (
  <section className="auth-left-showcase">
    <div className="auth-hero-block">
      <h1>
        Your DSA Journey,
        <span className="auth-hero-highlight">All in One Place.</span>
      </h1>
      <p className="auth-hero-subtitle">
        Track your progress, solve problems, and become a better developer — one question at a time.
      </p>
    </div>

    <div className="auth-features-row">
      {featureCards.map((item) => {
        const Icon = item.icon;
        return (
          <div key={item.title} className="auth-feat-card">
            <span className="auth-vertical-feat-icon"><Icon size={15} /></span>
            <h4>{item.title}</h4>
            <p>{item.desc}</p>
          </div>
        );
      })}
    </div>

    <AuthLaptopPreview />
    <AuthTrustBar />
  </section>
);

export default AuthShowcase;
