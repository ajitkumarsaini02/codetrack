import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight, User, AtSign, Mail } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { warmUpServer } from "../../services/api";
import Button from "../../components/Button";
import AuthModeTabs from "./AuthModeTabs";
import PasswordInput from "./PasswordInput";

const Register = () => {
  const [formData, setFormData] = useState({ name: "", username: "", email: "", password: "", confirmPassword: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [slowHint, setSlowHint] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  useEffect(() => { warmUpServer(); }, []);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password.length < 8) return setError("Password must contain at least 8 characters");
    if (formData.password !== formData.confirmPassword) return setError("Passwords do not match");

    setLoading(true);
    setSlowHint(false);
    const slowTimer = setTimeout(() => setSlowHint(true), 3500);
    try {
      await register({ name: formData.name.trim(), username: formData.username.trim(), email: formData.email.trim(), password: formData.password });
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || err.message || "Registration failed. Please check the form and try again.");
    } finally {
      clearTimeout(slowTimer);
      setSlowHint(false);
      setLoading(false);
    }
  };

  return (
    <>
      <div className="auth-card-header-split">
        <h2>Create Account</h2>
        <p>Start tracking your coding journey today</p>
      </div>
      <AuthModeTabs mode="register" />
      {error && <div className="auth-alert error"><AlertCircle size={18} /><span>{error}</span></div>}

      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-input-row">
          <div className="form-group">
            <label htmlFor="register-name">Full Name</label>
            <div className="input-icon-wrap">
              <User size={16} className="input-leading-icon" />
              <input id="register-name" name="name" type="text" required placeholder="Full name" value={formData.name} onChange={handleChange} />
            </div>
          </div>
          <div className="form-group">
            <label htmlFor="register-username">Username</label>
            <div className="input-icon-wrap">
              <AtSign size={16} className="input-leading-icon" />
              <input id="register-username" name="username" type="text" required autoComplete="username" placeholder="Username" value={formData.username} onChange={handleChange} />
            </div>
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="register-email">Email Address</label>
          <div className="input-icon-wrap">
            <Mail size={16} className="input-leading-icon" />
            <input id="register-email" name="email" type="email" required autoComplete="email" placeholder="Enter your email address" value={formData.email} onChange={handleChange} />
          </div>
        </div>

        <PasswordInput id="register-password" name="password" label="Password (min 8 characters)" value={formData.password} onChange={handleChange} placeholder="Create a password" autoComplete="new-password" minLength={8} />
        <PasswordInput id="register-confirmPassword" name="confirmPassword" label="Confirm Password" value={formData.confirmPassword} onChange={handleChange} placeholder="Confirm your password" autoComplete="new-password" />

        <Button type="submit" className="auth-submit-btn" disabled={loading}>
          {loading ? (slowHint ? "Waking up server..." : "Creating account...") : <><span>Create Account</span><ArrowRight size={17} /></>}
        </Button>

        {loading && slowHint && (
          <p style={{ fontSize: "0.8rem", color: "var(--text-secondary)", textAlign: "center", margin: "0.25rem 0 0" }}>
            Server is waking up from sleep. This usually takes a few seconds...
          </p>
        )}
      </form>

      <div className="auth-card-footer">
        <p>Already have an account? <Link to="/login" className="auth-link">Login <ArrowRight size={14} /></Link></p>
      </div>
    </>
  );
};

export default Register;
