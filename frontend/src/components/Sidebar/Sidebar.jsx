import { NavLink, Link, useNavigate } from "react-router-dom";
import { X } from "lucide-react";
import Logo from "../Logo";
import { useAuth } from "../../hooks/useAuth";
import { mainNav, secondaryNav } from "./sidebarNav";
import SidebarFooter from "./SidebarFooter";

const Sidebar = ({ collapsed = false, mobileOpen = false, onCloseMobile }) => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLinkClick = () => {
    if (onCloseMobile) onCloseMobile();
  };

  const handleLogout = () => {
    logout();
    navigate("/", { replace: true });
    if (onCloseMobile) onCloseMobile();
  };

  const renderLinks = (items, checkEnd = false) =>
    items.map((item) => {
      const Icon = item.icon;
      return (
        <NavLink
          key={item.path}
          to={item.path}
          end={checkEnd && item.path === "/dashboard"}
          className={({ isActive }) => `sidebar-link${isActive ? " active" : ""}`}
          title={collapsed && !mobileOpen ? item.name : undefined}
          onClick={handleLinkClick}
        >
          <Icon size={18} className="sidebar-link-icon" />
          {(!collapsed || mobileOpen) && <span className="sidebar-link-text">{item.name}</span>}
          <span className="sidebar-active-indicator" />
        </NavLink>
      );
    });

  return (
    <aside
      className={`sidebar${collapsed ? " sidebar--collapsed" : ""}${
        mobileOpen ? " sidebar--mobile-open" : ""
      }`}
    >
      <div className="sidebar-logo">
        <Link to="/landing" className="sidebar-brand-group" onClick={handleLinkClick} title="CodeTrack Landing Page">
          <Logo size={28} />
          {(!collapsed || mobileOpen) && (
            <div className="sidebar-brand-text">
              <h2>CodeTrack</h2>
              <span className="sidebar-brand-badge">PRO</span>
            </div>
          )}
        </Link>
        <button type="button" className="sidebar-close-btn" onClick={onCloseMobile} aria-label="Close menu">
          <X size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        {(!collapsed || mobileOpen) && <div className="sidebar-group-label">WORKSPACE</div>}
        <div className="sidebar-group-items">{renderLinks(mainNav, true)}</div>
        <div className="sidebar-divider" />
        {(!collapsed || mobileOpen) && <div className="sidebar-group-label">ACCOUNT</div>}
        <div className="sidebar-group-items">{renderLinks(secondaryNav)}</div>
      </nav>

      <SidebarFooter
        isAuthenticated={isAuthenticated}
        user={user}
        collapsed={collapsed}
        mobileOpen={mobileOpen}
        onLogout={handleLogout}
        onLinkClick={handleLinkClick}
      />
    </aside>
  );
};

export default Sidebar;
