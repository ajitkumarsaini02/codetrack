import { Link } from "react-router-dom";
import { LogIn, UserPlus } from "lucide-react";

const AuthModeTabs = ({ mode }) => (
  <div className="auth-mode-tabs" role="tablist" aria-label="Authentication mode">
    <Link
      to="/login"
      className={`auth-mode-tab${mode === "login" ? " active" : ""}`}
      role="tab"
      aria-selected={mode === "login"}
    >
      <LogIn size={15} />
      <span>Login</span>
    </Link>
    <Link
      to="/register"
      className={`auth-mode-tab${mode === "register" ? " active" : ""}`}
      role="tab"
      aria-selected={mode === "register"}
    >
      <UserPlus size={15} />
      <span>Register</span>
    </Link>
  </div>
);

export default AuthModeTabs;
