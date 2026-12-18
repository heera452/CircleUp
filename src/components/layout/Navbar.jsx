import { Menu, Bell, UserCircle, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Navbar({ onMenuClick }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <button className="icon-button mobile-menu" onClick={onMenuClick}>
        <Menu size={22} />
      </button>

      <div className="navbar-search">
        Welcome back, {user?.name || "Member"}!
      </div>

      <div className="navbar-actions">
        <Link to="/notifications" className="icon-button">
          <Bell size={20} />
        </Link>

        <Link to="/profile" className="icon-button">
          <UserCircle size={22} />
        </Link>

        <button className="icon-button" onClick={handleLogout} title="Logout">
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;