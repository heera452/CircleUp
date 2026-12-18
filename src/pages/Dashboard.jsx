
import { useNavigate } from "react-router-dom";
import {
  Users,
  MapPin,
  Image,
  Wallet,
  CalendarDays,
  Video,
  Bell,
  Settings,
  LogOut,
  Plus,
  ArrowUpRight,
  Heart,
  Menu
} from "lucide-react";

const activities = [
  { icon: Users, color: "purple", title: "New group created", detail: "Your Weekend Squad is ready", time: "Today" },
  { icon: Image, color: "pink", title: "New memory shared", detail: "A photo was added to shared memories", time: "Yesterday" },
  { icon: CalendarDays, color: "orange", title: "Upcoming event", detail: "Weekend get-together", time: "Tomorrow" }
];

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate("/login");
  };

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-icon"><Users size={23} /></div>
          <span>CircleUp</span>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          <a className="nav-item active" href="#dashboard">
            <Users size={19} /> Dashboard
          </a>
          <a className="nav-item" href="#groups">
            <Users size={19} /> My Groups
          </a>
          <a className="nav-item" href="#location">
            <MapPin size={19} /> Location
          </a>
          <a className="nav-item" href="#memories">
            <Image size={19} /> Memories
          </a>
          <a className="nav-item" href="#expenses">
            <Wallet size={19} /> Expenses
          </a>
          <a className="nav-item" href="#events">
            <CalendarDays size={19} /> Events
          </a>
          <a className="nav-item" href="#calls">
            <Video size={19} /> Calls
          </a>
        </nav>

        <div className="sidebar-bottom">
          <a className="nav-item" href="#settings">
            <Settings size={19} /> Settings
          </a>
          <button className="nav-item logout-button" onClick={handleLogout}>
            <LogOut size={19} /> Logout
          </button>
          <div className="sidebar-user">
            <div className="avatar">CU</div>
            <div>
              <strong>CircleUp User</strong>
              <small>Member</small>
            </div>
          </div>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <div className="mobile-menu"><Menu /></div>
            <span className="header-date">YOUR PERSONAL SPACE</span>
            <h2>Dashboard</h2>
          </div>

          <div className="header-actions">
            <button className="notification-button" aria-label="Notifications">
              <Bell size={20} />
              <span></span>
            </button>
            <div className="header-avatar">CU</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="banner-tag">LET'S CONNECT</span>
            <h1>Welcome back! 👋</h1>
            <p>Your groups, memories and moments — all in one place.</p>
            <button className="banner-button" onClick={() => document.getElementById("groups-section")?.scrollIntoView({ behavior: "smooth" })}>
              Explore your space <ArrowUpRight size={18} />
            </button>
          </div>
          <div className="banner-decoration">
            <div className="decoration-circle"><Heart size={54} /></div>
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple-bg"><Users /></div>
            <div><span>My Groups</span><h3>0</h3><small>Groups you're part of</small></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon pink-bg"><Image /></div>
            <div><span>Memories</span><h3>0</h3><small>Shared moments</small></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon orange-bg"><Wallet /></div>
            <div><span>Total Expenses</span><h3>₹0</h3><small>Across your groups</small></div>
          </div>
          <div className="stat-card">
            <div className="stat-icon green-bg"><CalendarDays /></div>
            <div><span>Upcoming Events</span><h3>0</h3><small>Events to look forward to</small></div>
          </div>
        </section>

        <section className="dashboard-section" id="groups-section">
          <div className="section-heading">
            <div>
              <h2>Your Groups</h2>
              <p>All your communities in one place.</p>
            </div>
            <button className="outline-button">
              <Plus size={17} /> Create group
            </button>
          </div>

          <div className="empty-groups">
            <div className="empty-icon"><Users size={32} /></div>
            <h3>Your circle starts here!</h3>
            <p>You haven't joined any groups yet. Create a group or join your friends.</p>
            <button className="primary-button">
              <Plus size={18} /> Create your first group
            </button>
          </div>
        </section>

        <section className="dashboard-section activity-section">
          <div className="section-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Stay updated with what's happening.</p>
            </div>
            <button className="text-button">View all</button>
          </div>

          <div className="activity-list">
            {activities.map((activity, index) => {
              const Icon = activity.icon;
              return (
                <div className="activity-item" key={index}>
                  <div className={`activity-icon ${activity.color}`}>
                    <Icon size={19} />
                  </div>
                  <div className="activity-details">
                    <strong>{activity.title}</strong>
                    <p>{activity.detail}</p>
                  </div>
                  <span className="activity-time">{activity.time}</span>
                </div>
              );
            })}
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 CircleUp · Bringing people closer.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
