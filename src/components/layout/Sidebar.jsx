import { NavLink } from "react-router-dom";
import {
  LayoutDashboard, Users, MapPin, Images,
  Wallet, Video, CalendarDays, Bell,
  Settings, ShieldCheck
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";

const links = [
  { to: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { to: "/groups", label: "My Groups", icon: Users },
  { to: "/location", label: "Location", icon: MapPin },
  { to: "/memories", label: "Memories", icon: Images },
  { to: "/expenses", label: "Expenses", icon: Wallet },
  { to: "/calls", label: "Calls", icon: Video },
  { to: "/events", label: "Events", icon: CalendarDays },
  { to: "/notifications", label: "Notifications", icon: Bell },
  { to: "/profile", label: "My Profile", icon: Settings }
];

function Sidebar({ closeMenu }) {
  const { user } = useAuth();

  return (
    <aside className="sidebar">
      <div className="sidebar-brand">
        <div className="brand-icon small">C</div>
        <span>CircleUp</span>
      </div>

      <p className="sidebar-heading">MENU</p>

      <nav>
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={closeMenu}
            className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
          >
            <Icon size={19} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {user?.role === "ADMIN" && (
        <>
          <p className="sidebar-heading">ADMINISTRATION</p>
          <NavLink to="/admin" className="nav-link" onClick={closeMenu}>
            <ShieldCheck size={19} />
            <span>Admin Portal</span>
          </NavLink>
        </>
      )}
    </aside>
  );
}

export default Sidebar;