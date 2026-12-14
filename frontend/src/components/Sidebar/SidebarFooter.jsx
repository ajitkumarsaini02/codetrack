import { Link } from "react-router-dom";
import { LogIn, LogOut, UserPlus } from "lucide-react";

const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "U");

const SidebarFooter = ({
  isAuthenticated,
  user,
  collapsed,
  mobileOpen,
  onLogout,
  onLinkClick,
}) => (
  <div className="sidebar-user">
    {isAuthenticated && user ? (
      <div className="sidebar-user-card">
        <div className="sidebar-user-info">
          <div className="sidebar-avatar">{getInitial(user.name || user.username)}</div>
          {(!collapsed || mobileOpen) && (
            <div className="sidebar-user-details">
              <p className="sidebar-user-name">{user.name || user.username}</p>
              <p className="sidebar-user-email">{user.email}</p>
            </div>
          )}
        </div>

        <button
          type="button"
          className="sidebar-logout-btn"
          onClick={onLogout}
          title="Log out of CodeTrack"
          aria-label="Log out"
        >
          <LogOut size={15} />
          {(!collapsed || mobileOpen) && <span>Log Out</span>}
        </button>
      </div>
    ) : (
      <div className="sidebar-guest-actions">
        <Link to="/login" className="sidebar-guest-btn primary" title="Sign In" onClick={onLinkClick}>
          <LogIn size={14} />
          {(!collapsed || mobileOpen) && <span>Sign In</span>}
        </Link>
        {(!collapsed || mobileOpen) && (
          <Link to="/register" className="sidebar-guest-btn secondary" onClick={onLinkClick}>
            <UserPlus size={14} />
            <span>Register</span>
          </Link>
        )}
      </div>
    )}
  </div>
);

export default SidebarFooter;
