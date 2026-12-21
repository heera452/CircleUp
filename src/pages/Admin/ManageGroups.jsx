
import { useMemo, useState } from "react";

import {
  Search,
  Users,
  UserCheck,
  UserX,
  Trash2,
  ShieldCheck,
  UsersRound as GroupIcon,
} from "lucide-react";

import "./ManageGroups.css";

function ManageGroups() {
  const [groups, setGroups] = useState([
    {
      id: 1,
      name: "Weekend Squad",
      owner: "Arun Kumar",
      members: 8,
      category: "Friends",
      status: "Active",
    },
    {
      id: 2,
      name: "College Crew",
      owner: "Priya Sharma",
      members: 12,
      category: "College",
      status: "Active",
    },
    {
      id: 3,
      name: "Travel Buddies",
      owner: "Rahul Raj",
      members: 5,
      category: "Travel",
      status: "Suspended",
    },
    {
      id: 4,
      name: "Family Circle",
      owner: "Sneha Devi",
      members: 6,
      category: "Family",
      status: "Active",
    },
    {
      id: 5,
      name: "Project Team",
      owner: "Karthik S",
      members: 4,
      category: "Work",
      status: "Active",
    },
  ]);

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredGroups = useMemo(() => {
    return groups.filter((group) => {
      const matchesSearch =
        group.name.toLowerCase().includes(search.toLowerCase()) ||
        group.owner.toLowerCase().includes(search.toLowerCase());

      const matchesFilter =
        filter === "All" || group.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [groups, search, filter]);

  const activeCount = groups.filter(
    (group) => group.status === "Active"
  ).length;

  const suspendedCount = groups.filter(
    (group) => group.status === "Suspended"
  ).length;

  const toggleStatus = (id) => {
    setGroups((previousGroups) =>
      previousGroups.map((group) =>
        group.id === id
          ? {
              ...group,
              status:
                group.status === "Active" ? "Suspended" : "Active",
            }
          : group
      )
    );
  };

  const deleteGroup = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this group?"
    );

    if (confirmed) {
      setGroups((previousGroups) =>
        previousGroups.filter((group) => group.id !== id)
      );
    }
  };

  return (
    <main className="manage-groups-main">
      <header className="manage-groups-header">
        <div>
          <h1>Manage Groups</h1>
          <p>Monitor and manage groups across CircleUp.</p>
        </div>

        <div className="manage-groups-admin">
          <ShieldCheck size={20} />
          Administrator
        </div>
      </header>

      <section className="manage-groups-stats">
        <div className="manage-groups-stat">
          <GroupIcon size={23} />
          <div>
            <span>Total Groups</span>
            <h2>{groups.length}</h2>
          </div>
        </div>

        <div className="manage-groups-stat">
          <UserCheck size={23} />
          <div>
            <span>Active Groups</span>
            <h2>{activeCount}</h2>
          </div>
        </div>

        <div className="manage-groups-stat">
          <UserX size={23} />
          <div>
            <span>Suspended Groups</span>
            <h2>{suspendedCount}</h2>
          </div>
        </div>
      </section>

      <section className="manage-groups-panel">
        <div className="manage-groups-toolbar">
          <div>
            <h2>All Groups</h2>
            <p>Review group information and platform status.</p>
          </div>

          <div className="manage-groups-controls">
            <div className="manage-groups-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search group or owner..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="All">All Groups</option>
              <option value="Active">Active</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="manage-groups-table-wrapper">
          <table className="manage-groups-table">
            <thead>
              <tr>
                <th>GROUP</th>
                <th>OWNER</th>
                <th>MEMBERS</th>
                <th>CATEGORY</th>
                <th>STATUS</th>
                <th>ACTIONS</th>
              </tr>
            </thead>

            <tbody>
              {filteredGroups.map((group) => (
                <tr key={group.id}>
                  <td>
                    <div className="manage-group-details">
                      <div className="manage-group-avatar">
                        {group.name.charAt(0)}
                      </div>
                      <strong>{group.name}</strong>
                    </div>
                  </td>

                  <td>{group.owner}</td>

                  <td>
                    <span className="manage-group-members">
                      <Users size={15} />
                      {group.members}
                    </span>
                  </td>

                  <td>{group.category}</td>

                  <td>
                    <span
                      className={`manage-group-status ${
                        group.status === "Active"
                          ? "group-status-active"
                          : "group-status-suspended"
                      }`}
                    >
                      {group.status}
                    </span>
                  </td>

                  <td>
                    <div className="manage-group-actions">
                      <button
                        className="manage-group-toggle"
                        onClick={() => toggleStatus(group.id)}
                      >
                        {group.status === "Active"
                          ? "Suspend"
                          : "Activate"}
                      </button>

                      <button
                        className="manage-group-delete"
                        onClick={() => deleteGroup(group.id)}
                        aria-label={`Delete ${group.name}`}
                      >
                        <Trash2 size={17} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}

              {filteredGroups.length === 0 && (
                <tr>
                  <td colSpan="6" className="manage-groups-empty">
                    No groups found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export default ManageGroups;
