
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserCheck,
  UserX,
  Trash2,
  ShieldCheck,
} from "lucide-react";

import "./ManageUsers.css";

function ManageUsers() {
  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Arun Kumar",
      email: "arun@gmail.com",
      role: "Member",
      status: "Active",
      joined: "Dec 10, 2026",
    },
    {
      id: 2,
      name: "Priya Sharma",
      email: "priya@gmail.com",
      role: "Member",
      status: "Active",
      joined: "Dec 12, 2026",
    },
    {
      id: 3,
      name: "Rahul Raj",
      email: "rahul@gmail.com",
      role: "Member",
      status: "Blocked",
      joined: "Dec 14, 2026",
    },
    {
      id: 4,
      name: "Sneha Devi",
      email: "sneha@gmail.com",
      role: "Member",
      status: "Active",
      joined: "Dec 16, 2026",
    },
    {
      id: 5,
      name: "Karthik S",
      email: "karthik@gmail.com",
      role: "Member",
      status: "Active",
      joined: "Dec 18, 2026",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredUsers = useMemo(() => {
    return users.filter((user) => {
      const matchesSearch =
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || user.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [users, search, filter]);

  const activeCount = users.filter(
    (user) => user.status === "Active"
  ).length;

  const blockedCount = users.filter(
    (user) => user.status === "Blocked"
  ).length;

  const toggleStatus = (id) => {
    setUsers((previousUsers) =>
      previousUsers.map((user) =>
        user.id === id
          ? {
              ...user,
              status:
                user.status === "Active" ? "Blocked" : "Active",
            }
          : user
      )
    );
  };

  const deleteUser = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this user?"
    );

    if (confirmed) {
      setUsers((previousUsers) =>
        previousUsers.filter((user) => user.id !== id)
      );
    }
  };

  return (
    <div className="manage-users-main">
      <header className="manage-users-header">
        <div>
          <h1>Manage Users</h1>
          <p>View and manage CircleUp registered members.</p>
        </div>

        <div className="manage-users-admin">
          <ShieldCheck size={20} />
          Administrator
        </div>
      </header>

      <section className="manage-users-stats">
        <div className="manage-users-stat">
          <Users size={23} />
          <div>
            <span>Total Users</span>
            <h2>{users.length}</h2>
          </div>
        </div>

        <div className="manage-users-stat">
          <UserCheck size={23} />
          <div>
            <span>Active Users</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="manage-users-stat">
          <UserX size={23} />
          <div>
            <span>Blocked Users</span>
            <h2>{blockedCount}</h2>
          </div>
        </div>
      </section>

      <section className="manage-users-table-panel">
        <div className="manage-users-toolbar">
          <div>
            <h2>Registered Members</h2>
            <p>Manage member accounts and access.</p>
          </div>

          <div className="manage-users-controls">
            <div className="manage-users-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search name or email..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Users</option>
              <option value="Active">Active</option>
              <option value="Blocked">Blocked</option>
            </select>
          </div>
        </div>

        <div className="manage-users-table-wrapper">
          <table className="manage-users-table">
            <thead>
              <tr>
                <th>USER</th>
                <th>ROLE</th>
                <th>JOINED DATE</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredUsers.map((user) => (
                <tr key={user.id}>
                  <td>
                    <div className="manage-user-details">
                      <div className="manage-user-avatar">
                        {user.name.charAt(0)}
                      </div>

                      <div>
                        <strong>{user.name}</strong>
                        <span>{user.email}</span>
                      </div>
                    </div>
                  </td>

                  <td>{user.role}</td>
                  <td>{user.joined}</td>

                  <td>
                    <span
                      className={`manage-user-status ${
                        user.status === "Active"
                          ? "status-active"
                          : "status-blocked"
                      }`}
                    >
                      {user.status}
                    </span>
                  </td>

                  <td>
                    <div className="manage-user-actions">
                      <button
                        className="manage-user-toggle"
                        onClick={() => toggleStatus(user.id)}
                      >
                        {user.status === "Active"
                          ? "Block"
                          : "Activate"}
                      </button>

                      <button
                        className="manage-user-delete"
                        onClick={() => deleteUser(user.id)}
                        aria-label={`Delete ${user.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan="5" className="manage-users-empty">
                    No users found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default ManageUsers;
