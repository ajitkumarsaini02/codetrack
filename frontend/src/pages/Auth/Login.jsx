import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AlertCircle, ArrowRight, Mail, Layers } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { warmUpServer } from "../../services/api";
import Button from "../../components/Button";
import AuthModeTabs from "./AuthModeTabs";
import PasswordInput from "./PasswordInput";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slowHint, setSlowHint] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const rawFrom = location.state?.from?.pathname;
  const from = rawFrom && rawFrom !== "/" ? rawFrom : "/dashboard";

  useEffect(() => { warmUpServer(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setSlowHint(false);
    const slowTimer = setTimeout(() => setSlowHint(true), 3500);
    try {
      await login({ email: email.trim(), password });
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Failed to log in. Please check your credentials.");
    } finally {
      clearTimeout(slowTimer);
      setSlowHint(false);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-card-header-split">
        <h2>Welcome Back!</h2>
        <p>Login to continue your coding journey</p>
      </div>
      <AuthModeTabs mode="login" />
      {error && <div className="auth-alert error"><AlertCircle size={18} /><span>{error}</span></div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-email">Email Address</label>
          <div className="input-icon-wrap">
            <Mail size={16} className="input-leading-icon" />
            <input id="login-email" type="email" required autoComplete="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
        </div>

        <PasswordInput id="login-password" name="password" label="Password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter your password" autoComplete="current-password" />

        <div className="auth-options-row">
          <label className="auth-remember-label">
            <input type="checkbox" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} />
            <span>Remember me</span>
          </label>
          <Link to="/sheets" className="auth-link" style={{ fontSize: "0.78rem" }}>Explore Sheets</Link>
        </div>

        <Button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? (slowHint ? "Waking up server..." : "Signing in...") : <><span>Login</span><ArrowRight size={17} /></>}
        </Button>

        {loading && slowHint && (
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center", margin: "0.25rem 0 0" }}>
            Server is waking up from sleep. This usually takes a few seconds...
          </p>
        )}
      </form>

      <div className="auth-divider">or</div>
      <Link to="/sheets" className="auth-guest-btn"><Layers size={15} /><span>Practice DSA Sheets as Guest</span></Link>
      <div className="auth-card-footer">
        <p>Don&apos;t have an account? <Link to="/register" className="auth-link">Register now <ArrowRight size={14} /></Link></p>
      </div>
    </>
  );
};

export default Login;
