import { useState, useEffect, useRef } from "react";
import { Sun, Moon, Bell, ChevronDown, Menu } from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { useTheme } from "../../hooks/useTheme";
import { defaultNotifications } from "./notificationsData";
import NavbarNotifications from "./NavbarNotifications";
import NavbarSearch from "./NavbarSearch";

const Navbar = ({ onToggleSidebar }) => {
  const { user, isAuthenticated } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [searchVal, setSearchVal] = useState("");
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false,
  );
  const [notifications, setNotifications] = useState(defaultNotifications);
  const [showNotifications, setShowNotifications] = useState(false);
  const notifRef = useRef(null);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (notifRef.current && !notifRef.current.contains(e.target)) setShowNotifications(false);
    };
    if (showNotifications) document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [showNotifications]);

  const unreadCount = notifications.filter((n) => !n.read).length;
  const getInitial = (name) => (name ? name.charAt(0).toUpperCase() : "U");

  return (
    <header className="top-navbar">
      <div className="navbar-left">
        <button type="button" className="icon-button navbar-menu-btn" onClick={onToggleSidebar} aria-label="Toggle sidebar" title="Toggle sidebar">
          <Menu size={20} />
        </button>
      </div>

      <NavbarSearch isMobile={isMobile} searchVal={searchVal} onChange={setSearchVal} />

      <div className="navbar-right">
        <button type="button" className="icon-button theme-toggle-btn" onClick={toggleTheme} aria-label="Toggle theme" title={theme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}>
          {theme === "dark" ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <div className="navbar-notif-container" ref={notifRef}>
          <button type="button" className={`icon-button navbar-bell-btn${showNotifications ? " active" : ""}`} onClick={() => setShowNotifications((p) => !p)} aria-label="Notifications" title="Notifications">
            <Bell size={19} />
            {unreadCount > 0 && <span className="navbar-badge">{unreadCount > 9 ? "9+" : unreadCount}</span>}
          </button>

          {showNotifications && (
            <NavbarNotifications
              notifications={notifications}
              unreadCount={unreadCount}
              onMarkAllRead={(e) => { e.stopPropagation(); setNotifications((p) => p.map((n) => ({ ...n, read: true }))); }}
              onToggleRead={(id, e) => { e.stopPropagation(); setNotifications((p) => p.map((n) => (n.id === id ? { ...n, read: true } : n))); }}
              onClearAll={(e) => { e.stopPropagation(); setNotifications([]); }}
            />
          )}
        </div>

        {isAuthenticated && user ? (
          <div className="navbar-user">
            <div className="header-avatar">{getInitial(user.name || user.username)}</div>
            <span className="navbar-user-name">{user.name || user.username}</span>
            <ChevronDown size={15} className="navbar-chevron" />
          </div>
        ) : null}
      </div>
    </header>
  );
};

export default Navbar;
