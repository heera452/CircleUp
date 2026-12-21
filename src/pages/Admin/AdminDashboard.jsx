
import {
  Users,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  ArrowUpRight,
  Activity,
  UsersRound,
  UserRound,
  Settings,
  FileText,
  Bell,
} from "lucide-react";

import { Link } from "react-router-dom";

function AdminDashboard() {
  const stats = [
    {
      title: "Total Users",
      value: "1,250",
      change: "+12% this month",
      icon: Users,
    },
    {
      title: "Total Groups",
      value: "348",
      change: "+8% this month",
      icon: UsersRound,
    },
    {
      title: "Active Groups",
      value: "286",
      change: "82% of all groups",
      icon: Activity,
    },
    {
      title: "Pending Reports",
      value: "12",
      change: "Needs attention",
      icon: AlertTriangle,
    },
  ];

  const activities = [
    {
      title: "New user registered",
      description: "A new member joined CircleUp.",
      time: "5 minutes ago",
    },
    {
      title: "New group created",
      description: "A group named Weekend Friends was created.",
      time: "20 minutes ago",
    },
    {
      title: "Report submitted",
      description: "A member submitted a group report.",
      time: "1 hour ago",
    },
    {
      title: "User profile updated",
      description: "A member updated their profile information.",
      time: "2 hours ago",
    },
  ];

  return (
    <>
      <header className="admin-topbar">
        <div>
          <h1>Admin Dashboard</h1>
          <p>Welcome back! Here's what's happening on CircleUp.</p>
        </div>

        <div className="admin-top-actions">
          <button className="admin-bell" aria-label="Notifications">
            <Bell size={20} />
          </button>

          <div className="admin-profile">
            <div className="admin-avatar">A</div>
            <div>
              <strong>Administrator</strong>
              <span>Super Admin</span>
            </div>
          </div>
        </div>
      </header>

      <section className="admin-welcome">
        <div>
          <h2>Platform Overview</h2>
          <p>Monitor users, groups and platform activity.</p>
        </div>
        <ShieldCheck size={42} />
      </section>

      <section className="admin-stats">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="admin-stat-card" key={stat.title}>
              <div className="admin-stat-top">
                <span>{stat.title}</span>
                <div className="admin-stat-icon">
                  <Icon size={21} />
                </div>
              </div>

              <h2>{stat.value}</h2>

              <p>
                <TrendingUp size={15} />
                {stat.change}
              </p>
            </div>
          );
        })}
      </section>

      <section className="admin-content-grid">
        <div className="admin-panel">
          <div className="admin-panel-heading">
            <div>
              <h2>Recent Activity</h2>
              <p>Latest activity across the platform</p>
            </div>
            <Activity size={21} />
          </div>

          <div className="admin-activity-list">
            {activities.map((activity, index) => (
              <div className="admin-activity-item" key={index}>
                <div className="admin-activity-dot"></div>

                <div className="admin-activity-info">
                  <strong>{activity.title}</strong>
                  <p>{activity.description}</p>
                  <span>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="admin-panel admin-quick-panel">
          <h2>Quick Actions</h2>
          <p>Manage important platform sections.</p>

          <Link to="/admin/users" className="admin-quick-link">
            <UserRound size={19} />
            Manage Users
            <ArrowUpRight size={17} />
          </Link>

          <Link to="/admin/groups" className="admin-quick-link">
            <UsersRound size={19} />
            Manage Groups
            <ArrowUpRight size={17} />
          </Link>

          <Link to="/admin/rules" className="admin-quick-link">
            <Settings size={19} />
            Update Platform Rules
            <ArrowUpRight size={17} />
          </Link>

          <Link to="/admin/reports" className="admin-quick-link">
            <FileText size={19} />
            Review Reports
            <ArrowUpRight size={17} />
          </Link>

          <Link to="/admin/activity" className="admin-quick-link">
            <Activity size={19} />
            View Activity Logs
            <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>

      <footer className="admin-footer">
        CircleUp Admin Portal · Platform Management
      </footer>
    </>
  );
}

export default AdminDashboard;
