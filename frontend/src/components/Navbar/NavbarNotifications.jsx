import { CheckCircle2, Target, Sparkles, Check, Trash2, BellOff } from "lucide-react";

const getNotificationIcon = (type) => {
  if (type === "goal") return <Target size={16} className="notif-icon-goal" />;
  if (type === "sync") return <CheckCircle2 size={16} className="notif-icon-sync" />;
  return <Sparkles size={16} className="notif-icon-roadmap" />;
};

const NavbarNotifications = ({
  notifications,
  unreadCount,
  onMarkAllRead,
  onToggleRead,
  onClearAll,
}) => (
  <div className="notifications-dropdown">
    <div className="notif-dropdown-header">
      <div className="notif-header-title">
        <h4>Notifications</h4>
        {unreadCount > 0 && <span className="notif-unread-tag">{unreadCount} new</span>}
      </div>
      {unreadCount > 0 && (
        <button
          type="button"
          className="notif-mark-read-btn"
          onClick={onMarkAllRead}
          title="Mark all as read"
        >
          <Check size={14} /> Mark all read
        </button>
      )}
    </div>

    <div className="notif-dropdown-list">
      {notifications.length > 0 ? (
        notifications.map((item) => (
          <div
            key={item.id}
            className={`notif-item${!item.read ? " unread" : ""}`}
            onClick={(e) => onToggleRead(item.id, e)}
          >
            <div className={`notif-icon-pill ${item.type}`}>{getNotificationIcon(item.type)}</div>
            <div className="notif-item-body">
              <div className="notif-item-top">
                <strong className="notif-item-title">{item.title}</strong>
                <span className="notif-item-time">{item.time}</span>
              </div>
              <p className="notif-item-message">{item.message}</p>
            </div>
            {!item.read && <span className="notif-unread-dot" />}
          </div>
        ))
      ) : (
        <div className="notif-empty-state">
          <div className="notif-empty-icon">
            <BellOff size={24} />
          </div>
          <h5>All caught up!</h5>
          <p>No new notifications right now. Keep up the practice!</p>
        </div>
      )}
    </div>

    {notifications.length > 0 && (
      <div className="notif-dropdown-footer">
        <button type="button" className="notif-clear-btn" onClick={onClearAll}>
          <Trash2 size={13} /> Clear all
        </button>
      </div>
    )}
  </div>
);

export default NavbarNotifications;
