const AuthTrustBar = () => (
  <div className="auth-trust-bar">
    <div className="auth-trust-left">
      <div className="auth-avatar-stack" aria-hidden="true">
        <span className="auth-avatar-dot" style={{ background: "#7400B8" }}>A</span>
        <span className="auth-avatar-dot" style={{ background: "#5E60CE" }}>R</span>
        <span className="auth-avatar-dot" style={{ background: "#4EA8DE" }}>K</span>
        <span className="auth-avatar-dot" style={{ background: "#0D9488" }}>S</span>
      </div>
      <div className="auth-trust-meta">
        <strong>Trusted by Developers</strong>
        <span>1,447+ Curated Roadmap Questions</span>
      </div>
    </div>
    <div className="auth-trust-platforms">
      <span className="auth-plat-badge">LeetCode</span>
      <span className="auth-plat-badge">Codeforces</span>
      <span className="auth-plat-badge">CodeChef</span>
      <span className="auth-plat-badge">GeeksforGeeks</span>
    </div>
  </div>
);

export default AuthTrustBar;
