import ModulePage from "../components/common/ModulePage";
import { useAuth } from "../context/AuthContext";

function Profile() {
  const { user } = useAuth();

  return (
    <div className="page-container">
      <h1>My Profile</h1>
      <div className="module-card">
        <h2>{user?.name || "Member"}</h2>
        <p>{user?.email || "Email not available"}</p>
        <p>Role: {user?.role || "USER"}</p>
      </div>
    </div>
  );
}

export default Profile;