
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import Dashboard from "./pages/Dashboard";
import Groups from "./pages/Groups";
import GroupDetails from "./pages/GroupDetails";
import Invitations from "./pages/Invitations";
import GroupChat from "./pages/GroupChat";
import Location from "./pages/Location";
import Expenses from "./pages/Expenses";
import Events from "./pages/Events";
import Calls from "./pages/Calls";
import Notifications from "./pages/Notifications";
import Memories from "./pages/Memories";
import ForgotPassword from "./pages/auth/ForgotPassword";

import AdminDashboard from "./pages/Admin/AdminDashboard";
import ManageUsers from "./pages/Admin/ManageUsers";
import ManageGroups from "./pages/Admin/ManageGroups";
import PlatformRules from "./pages/Admin/PlatformRules";
import Reports from "./pages/Admin/Reports";
import ActivityLogs from "./pages/Admin/ActivityLogs";

import MemberLayout from "./components/MemberLayout";
import AdminLayout from "./components/AdminLayout";

import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />

        {/* Member Portal */}
        <Route element={<MemberLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/groups" element={<Groups />} />
          <Route path="/groups/:id" element={<GroupDetails />} />
          <Route path="/invitations" element={<Invitations />} />
          <Route path="/chat" element={<GroupChat />} />
          <Route path="/location" element={<Location />} />
          <Route path="/memories" element={<Memories />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/events" element={<Events />} />
          <Route path="/calls" element={<Calls />} />
          <Route path="/notifications" element={<Notifications />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
        </Route>

        {/* Admin Portal */}
        <Route element={<AdminLayout />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/users" element={<ManageUsers />} />
          <Route path="/admin/groups" element={<ManageGroups />} />
          <Route path="/admin/rules" element={<PlatformRules />} />
          <Route path="/admin/reports" element={<Reports />} />
          <Route path="/admin/activity" element={<ActivityLogs />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
