import { Flame, Code2, Trophy } from "lucide-react";
import Logo from "../../components/Logo";

const miniMenu = ["Dashboard", "Problems", "Contests", "Analytics", "Roadmap", "Settings"];

const AuthLaptopPreview = () => (
  <div className="auth-laptop-frame">
    <div className="auth-laptop-bezel">
      <div className="auth-laptop-topbar">
        <Logo size={14} />
        <span>CodeTrack</span>
      </div>
      <div className="auth-laptop-body">
        <div className="auth-laptop-sidebar">
          {miniMenu.map((item, idx) => (
            <span key={item} className={`auth-mini-nav${idx === 0 ? " active" : ""}`}>{item}</span>
          ))}
        </div>
        <div className="auth-laptop-main">
          <div className="auth-laptop-greet">
            <strong>Good Morning, Developer 👋</strong>
            <span>Keep going! You&apos;re doing great!</span>
          </div>
          <div className="auth-laptop-kpis">
            <div className="auth-mini-kpi">
              <span><Code2 size={11} /> LeetCode</span>
              <strong>501+</strong>
            </div>
            <div className="auth-mini-kpi">
              <span><Trophy size={11} /> CodeChef</span>
              <strong>1408</strong>
            </div>
            <div className="auth-mini-kpi">
              <span><Flame size={11} /> Streak</span>
              <strong>137 days</strong>
            </div>
          </div>
          <div className="auth-laptop-progress">
            <div className="auth-laptop-progress-head">
              <span>Your Progress</span>
              <strong>72%</strong>
            </div>
            <div className="auth-laptop-track"><div className="auth-laptop-fill" /></div>
            <p className="auth-laptop-quote">&ldquo;Discipline today, success tomorrow.&rdquo;</p>
          </div>
        </div>
      </div>
    </div>
    <div className="auth-laptop-base" />
  </div>
);

export default AuthLaptopPreview;
