
import { NavLink, Outlet, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  UserRound,
  UsersRound,
  Settings,
  FileText,
  Activity,
  LogOut,
} from "lucide-react";

import "../pages/Admin/AdminDashboard.css";
import "./AdminLayout.css";

function AdminLayout() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/admin", icon: LayoutDashboard },
    { name: "Manage Users", path: "/admin/users", icon: UserRound },
    { name: "Manage Groups", path: "/admin/groups", icon: UsersRound },
    { name: "Platform Rules", path: "/admin/rules", icon: Settings },
    { name: "Reports", path: "/admin/reports", icon: FileText },
    { name: "Activity Logs", path: "/admin/activity", icon: Activity },
  ];

  return (
    <div className="admin-layout">
      <aside className="admin-sidebar">
        <div className="admin-brand">
          <div className="admin-logo">C</div>
          <div>
            <h2>CircleUp</h2>
            <span>Admin Portal</span>
          </div>
        </div>

        <p className="admin-menu-label">MAIN MENU</p>

        <nav className="admin-navigation">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/admin"}
                className={({ isActive }) =>
                  isActive ? "admin-nav-link active" : "admin-nav-link"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <button
          className="admin-logout"
          onClick={() => navigate("/login")}
        >
          <LogOut size={19} />
          Logout
        </button>
      </aside>

      <main className="admin-main admin-layout-content">
        <Outlet />
      </main>
    </div>
  );
}

export default AdminLayout;
