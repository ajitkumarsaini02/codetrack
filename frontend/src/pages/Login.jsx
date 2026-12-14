import { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { warmUpServer } from "../services/api";
import Button from "../components/Button";
import { LogIn, AlertCircle, ArrowRight } from "lucide-react";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slowHint, setSlowHint] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const rawFrom = location.state?.from?.pathname;
  const from = rawFrom && rawFrom !== "/" ? rawFrom : "/dashboard";

  // Pre-warm backend on page open so Render cold start completes while user types
  useEffect(() => {
    warmUpServer();
  }, []);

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
      setError(
        err.response?.data?.message ||
          err.message ||
          "Failed to log in. Please check your credentials.",
      );
    } finally {
      clearTimeout(slowTimer);
      setSlowHint(false);
      setLoading(false);
    }
  };

  return (
    <div className="auth-card">
      <div className="auth-card-header">
        <h2>Welcome back</h2>
        <p>Sign in to continue tracking your DSA journey</p>
      </div>

      {error && (
        <div className="auth-alert error">
          <AlertCircle size={18} />
          <span>{error}</span>
        </div>
      )}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="login-email">Email Address</label>
          <input
            id="login-email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="form-group">
          <label htmlFor="login-password">Password</label>
          <input
            id="login-password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <Button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? (
            slowHint ? "Waking up server..." : "Signing in..."
          ) : (
            <>
              <LogIn size={18} /> Sign In
            </>
          )}
        </Button>

        {loading && slowHint && (
          <p
            style={{
              fontSize: "0.8rem",
              color: "var(--text-secondary)",
              textAlign: "center",
              margin: "0.25rem 0 0",
            }}
          >
            Server is waking up from sleep. This usually takes a few seconds...
          </p>
        )}
      </form>

      <div className="auth-card-footer">
        <p>
          Don't have an account?{" "}
          <Link to="/register" className="auth-link">
            Create account <ArrowRight size={14} />
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
