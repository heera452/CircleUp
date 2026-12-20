
import { useEffect, useMemo, useState } from "react";
import "./Notifications.css";
import {
  Bell,
  Users,
  MessageCircle,
  CalendarDays,
  Wallet,
  UserPlus,
  Check,
  CheckCheck,
  Trash2,
  Mail,
  BellOff,
  Filter,
} from "lucide-react";
import "./Notifications.css";

const sampleNotifications = [
  {
    id: 1,
    type: "group",
    title: "Welcome to CircleUp!",
    message: "Your group activities and updates will appear here.",
    time: new Date().toISOString(),
    read: false,
  },
  {
    id: 2,
    type: "message",
    title: "New group message",
    message: "A new message was posted in your group chat.",
    time: new Date(Date.now() - 3600000).toISOString(),
    read: false,
  },
  {
    id: 3,
    type: "event",
    title: "Upcoming group event",
    message: "Check the Events page for your group's upcoming plans.",
    time: new Date(Date.now() - 86400000).toISOString(),
    read: true,
  },
];

const iconMap = {
  group: Users,
  message: MessageCircle,
  event: CalendarDays,
  expense: Wallet,
  invitation: UserPlus,
  general: Bell,
};

const getTimeLabel = (dateValue) => {
  const date = new Date(dateValue);

  if (Number.isNaN(date.getTime())) return "Recently";

  const difference = Date.now() - date.getTime();

  if (difference < 0) {
    return date.toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  }

  const minutes = Math.floor(difference / 60000);

  if (minutes < 1) return "Just now";
  if (minutes < 60) return `${minutes} min ago`;

  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} hr ago`;

  const days = Math.floor(hours / 24);
  if (days < 7) return `${days} days ago`;

  return date.toLocaleDateString("en-IN");
};

function Notifications() {
  const [notifications, setNotifications] = useState(() => {
    try {
      const saved = localStorage.getItem("circleup_notifications");
      return saved ? JSON.parse(saved) : sampleNotifications;
    } catch {
      return sampleNotifications;
    }
  });

  const [filter, setFilter] = useState("All");

  useEffect(() => {
    localStorage.setItem(
      "circleup_notifications",
      JSON.stringify(notifications)
    );
  }, [notifications]);

  const unreadCount = notifications.filter(
    (notification) => !notification.read
  ).length;

  const filteredNotifications = useMemo(() => {
    if (filter === "Unread") {
      return notifications.filter((notification) => !notification.read);
    }

    if (filter === "Read") {
      return notifications.filter((notification) => notification.read);
    }

    return notifications;
  }, [notifications, filter]);

  const markAsRead = (id) => {
    setNotifications((old) =>
      old.map((item) =>
        item.id === id ? { ...item, read: true } : item
      )
    );
  };

  const markAsUnread = (id) => {
    setNotifications((old) =>
      old.map((item) =>
        item.id === id ? { ...item, read: false } : item
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications((old) =>
      old.map((item) => ({ ...item, read: true }))
    );
  };

  const deleteNotification = (id) => {
    setNotifications((old) => old.filter((item) => item.id !== id));
  };

  const clearAll = () => {
    if (
      window.confirm("Are you sure you want to clear all notifications?")
    ) {
      setNotifications([]);
    }
  };

  const addDemoNotification = () => {
    const newNotification = {
      id: Date.now(),
      type: "general",
      title: "New activity",
      message: "This is a sample notification added for testing.",
      time: new Date().toISOString(),
      read: false,
    };

    setNotifications((old) => [newNotification, ...old]);
    setFilter("All");
  };

  return (
    <div className="notifications-page">
      <div className="notifications-header">
        <div>
          <p className="notifications-eyebrow">STAY UPDATED</p>
          <h1>Notifications</h1>
          <p className="notifications-subtitle">
            All your CircleUp group updates in one place.
          </p>
        </div>

        <div className="notification-bell-icon">
          <Bell size={27} />
          {unreadCount > 0 && (
            <span className="notification-icon-count">
              {unreadCount > 99 ? "99+" : unreadCount}
            </span>
          )}
        </div>
      </div>

      <div className="notification-summary">
        <div className="notification-summary-icon">
          <Mail size={23} />
        </div>
        <div>
          <h2>{unreadCount} unread notifications</h2>
          <p>
            You have {notifications.length} notifications in total.
          </p>
        </div>
      </div>

      <div className="notifications-toolbar">
        <div className="notification-filter-heading">
          <Filter size={18} />
          <span>Activity</span>
        </div>

        <div className="notification-actions">
          <button
            className="notification-text-btn"
            onClick={markAllAsRead}
            disabled={unreadCount === 0}
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>

          <button
            className="notification-text-btn danger"
            onClick={clearAll}
            disabled={notifications.length === 0}
          >
            <Trash2 size={16} />
            Clear all
          </button>
        </div>
      </div>

      <div className="notification-tabs">
        {["All", "Unread", "Read"].map((tab) => (
          <button
            key={tab}
            className={filter === tab ? "active" : ""}
            onClick={() => setFilter(tab)}
          >
            {tab}
            {tab === "All" && (
              <span>{notifications.length}</span>
            )}
            {tab === "Unread" && <span>{unreadCount}</span>}
            {tab === "Read" && (
              <span>{notifications.length - unreadCount}</span>
            )}
          </button>
        ))}
      </div>

      <div className="notifications-list">
        {filteredNotifications.length === 0 ? (
          <div className="notifications-empty">
            <div className="notifications-empty-icon">
              <BellOff size={34} />
            </div>
            <h2>No notifications here</h2>
            <p>
              {filter === "Unread"
                ? "You're all caught up. No unread notifications."
                : filter === "Read"
                ? "You haven't read any notifications yet."
                : "Your notifications will appear here."}
            </p>
            <button
              className="notification-demo-btn"
              onClick={addDemoNotification}
            >
              <Bell size={16} />
              Add sample notification
            </button>
          </div>
        ) : (
          filteredNotifications.map((item) => {
            const Icon = iconMap[item.type] || Bell;

            return (
              <div
                className={`notification-card ${
                  item.read ? "read" : "unread"
                }`}
                key={item.id}
              >
                <div className={`notification-type-icon ${item.type}`}>
                  <Icon size={21} />
                </div>

                <div className="notification-content">
                  <div className="notification-title-row">
                    <h3>{item.title}</h3>
                    {!item.read && (
                      <span className="notification-new-dot" />
                    )}
                  </div>

                  <p>{item.message}</p>

                  <span className="notification-time">
                    {getTimeLabel(item.time)}
                  </span>
                </div>

                <div className="notification-card-actions">
                  {item.read ? (
                    <button
                      title="Mark as unread"
                      onClick={() => markAsUnread(item.id)}
                    >
                      <Mail size={17} />
                    </button>
                  ) : (
                    <button
                      title="Mark as read"
                      onClick={() => markAsRead(item.id)}
                    >
                      <Check size={18} />
                    </button>
                  )}

                  <button
                    title="Delete notification"
                    onClick={() => deleteNotification(item.id)}
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      <p className="notifications-footer-note">
        These are local demo notifications. Real-time group updates will be
        connected through the backend.
      </p>
    </div>
  );
}

export default Notifications;
