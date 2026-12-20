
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
import AdminDashboard from "./pages/Admin/AdminDashboard";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/groups" element={<Groups />} />
<Route path="/groups/:id" element={<GroupDetails />} />
<Route path="/invitations" element={<Invitations />} />
<Route path="/chat" element={<GroupChat />} />
<Route path="/location" element={<Location />} />
<Route path="/location" element={<Location />} />
<Route path="/expenses" element={<Expenses />} />
<Route path="/events" element={<Events />} />
<Route path="/calls" element={<Calls />} />
<Route path="/notifications" element={<Notifications />} />
<Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
