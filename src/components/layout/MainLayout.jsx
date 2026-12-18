import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";

function MainLayout() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app-layout">
      {menuOpen && (
        <div
          className="sidebar-overlay"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <div className={menuOpen ? "sidebar-container open" : "sidebar-container"}>
        <Sidebar closeMenu={() => setMenuOpen(false)} />
      </div>

      <div className="main-area">
        <Navbar onMenuClick={() => setMenuOpen(!menuOpen)} />
        <main className="page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default MainLayout;