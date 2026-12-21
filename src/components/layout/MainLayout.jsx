
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  Mail,
  MessageCircle,
  MapPin,
  Images,
  Wallet,
  CalendarDays,
  Video,
  Bell,
  Settings,
  LogOut
} from "lucide-react";
import "./MemberLayout.css";

function MemberLayout() {
  const navigate = useNavigate();

  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "My Groups", path: "/groups", icon: Users },
    { name: "Invitations", path: "/invitations", icon: Mail },
    { name: "Group Chat", path: "/chat", icon: MessageCircle },
    { name: "Location", path: "/location", icon: MapPin },
    { name: "Memories", path: "/memories", icon: Images },
    { name: "Expenses", path: "/expenses", icon: Wallet },
    { name: "Events", path: "/events", icon: CalendarDays },
    { name: "Calls", path: "/calls", icon: Video },
    { name: "Notifications", path: "/notifications", icon: Bell }
  ];

  return (
    <div className="member-layout">
      <aside className="member-sidebar">
        <h2 className="member-brand">◉ CircleUp</h2>

        <p className="member-menu-label">MENU</p>

        <nav className="member-nav">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "member-nav-item active" : "member-nav-item"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="member-sidebar-bottom">
          <button
            className="member-nav-item"
            onClick={() => navigate("/login")}
          >
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="member-content">
        <Outlet />
      </main>
    </div>
  );
}

export default MemberLayout;
