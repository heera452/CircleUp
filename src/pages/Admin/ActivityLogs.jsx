
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Download,
  RefreshCw,
} from "lucide-react";
import "./ActivityLogs.css";

const sampleLogs = [
  {
    id: 1,
    admin: "Admin",
    action: "User Blocked",
    target: "Rahul",
    category: "Users",
    details: "Blocked a user for reported harassment.",
    date: "2026-12-21",
    time: "09:30 AM",
  },
  {
    id: 2,
    admin: "Admin",
    action: "Group Suspended",
    target: "Weekend Squad",
    category: "Groups",
    details: "Temporarily suspended a reported group.",
    date: "2026-12-20",
    time: "04:15 PM",
  },
  {
    id: 3,
    admin: "Admin",
    action: "Report Resolved",
    target: "Report #3",
    category: "Reports",
    details: "Reviewed and resolved a spam report.",
    date: "2026-12-20",
    time: "02:10 PM",
  },
  {
    id: 4,
    admin: "Admin",
    action: "Platform Rules Updated",
    target: "Platform Settings",
    category: "Settings",
    details: "Updated group size and feature restrictions.",
    date: "2026-12-19",
    time: "11:45 AM",
  },
  {
    id: 5,
    admin: "Admin",
    action: "User Activated",
    target: "Priya",
    category: "Users",
    details: "Restored access to a previously blocked user.",
    date: "2026-12-18",
    time: "10:20 AM",
  },
  {
    id: 6,
    admin: "Admin",
    action: "Report Dismissed",
    target: "Report #5",
    category: "Reports",
    details: "Dismissed a report after review.",
    date: "2026-12-17",
    time: "01:05 PM",
  },
];

function ActivityLogs() {
  const [logs, setLogs] = useState(() => {
    try {
      const saved = localStorage.getItem("circleup_activity_logs");
      return saved ? JSON.parse(saved) : sampleLogs;
    } catch {
      return sampleLogs;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedLog, setSelectedLog] = useState(null);

  useEffect(() => {
    localStorage.setItem(
      "circleup_activity_logs",
      JSON.stringify(logs)
    );
  }, [logs]);

  const filteredLogs = useMemo(() => {
    return logs.filter((log) => {
      const searchText = [
        log.admin,
        log.action,
        log.target,
        log.category,
        log.details,
      ].join(" ").toLowerCase();

      const matchesSearch = searchText.includes(
        search.toLowerCase()
      );

      const matchesFilter =
        filter === "All" || log.category === filter;

      return matchesSearch && matchesFilter;
    });
  }, [logs, search, filter]);

  const addDemoLog = () => {
    const newLog = {
      id: Date.now(),
      admin: "Admin",
      action: "Activity Log Checked",
      target: "Activity Logs",
      category: "System",
      details: "Admin opened and refreshed the activity logs page.",
      date: new Date().toISOString().slice(0, 10),
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setLogs((previous) => [newLog, ...previous]);
  };

  const exportLogs = () => {
    const headers = [
      "Admin",
      "Action",
      "Target",
      "Category",
      "Details",
      "Date",
      "Time",
    ];

    const rows = filteredLogs.map((log) => [
      log.admin,
      log.action,
      log.target,
      log.category,
      log.details,
      log.date,
      log.time,
    ]);

    const csv = [headers, ...rows]
      .map((row) =>
        row.map((value) =>
          `"${String(value).replace(/"/g, '""')}"`
        ).join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "circleup-activity-logs.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  const clearLogs = () => {
    const confirmed = window.confirm(
      "Are you sure you want to clear all activity logs?"
    );

    if (confirmed) {
      setLogs([]);
      setSelectedLog(null);
    }
  };

  return (
    <div className="admin-main">
      <header className="admin-topbar">
        <div>
          <h2>Activity Logs</h2>
          <p>Monitor administrative actions and system activity.</p>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <span>Admin</span>
        </div>
      </header>

      <section className="activity-summary">
        <div className="activity-summary-card">
          <span>Total Activities</span>
          <h2>{logs.length}</h2>
        </div>

        <div className="activity-summary-card">
          <span>User Actions</span>
          <h2>
            {logs.filter((log) => log.category === "Users").length}
          </h2>
        </div>

        <div className="activity-summary-card">
          <span>Group Actions</span>
          <h2>
            {logs.filter((log) => log.category === "Groups").length}
          </h2>
        </div>

        <div className="activity-summary-card">
          <span>Report Actions</span>
          <h2>
            {logs.filter((log) => log.category === "Reports").length}
          </h2>
        </div>
      </section>

      <section className="activity-content">
        <div className="activity-heading">
          <div>
            <h3>Administrative History</h3>
            <p>View, search and export recorded activities.</p>
          </div>

          <div className="activity-buttons">
            <button
              className="activity-refresh-btn"
              onClick={addDemoLog}
            >
              <RefreshCw size={16} />
              Add Demo Log
            </button>

            <button
              className="activity-export-btn"
              onClick={exportLogs}
            >
              <Download size={16} />
              Export CSV
            </button>
          </div>
        </div>

        <div className="activity-toolbar">
          <div className="activity-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search activities..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            <option value="All">All Categories</option>
            <option value="Users">Users</option>
            <option value="Groups">Groups</option>
            <option value="Reports">Reports</option>
            <option value="Settings">Settings</option>
            <option value="System">System</option>
          </select>
        </div>

        <div className="activity-table-wrapper">
          <table className="activity-table">
            <thead>
              <tr>
                <th>Admin</th>
                <th>Action</th>
                <th>Target</th>
                <th>Category</th>
                <th>Date</th>
                <th>Time</th>
                <th>Details</th>
              </tr>
            </thead>

            <tbody>
              {filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.admin}</td>
                  <td className="activity-action">{log.action}</td>
                  <td>{log.target}</td>
                  <td>
                    <span className="activity-category">
                      {log.category}
                    </span>
                  </td>
                  <td>{log.date}</td>
                  <td>{log.time}</td>
                  <td>
                    <button
                      className="activity-view-btn"
                      onClick={() => setSelectedLog(log)}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredLogs.length === 0 && (
            <div className="activity-empty">
              No activity logs found.
            </div>
          )}
        </div>

        <div className="activity-footer">
          <span>
            Showing {filteredLogs.length} of {logs.length} activities
          </span>

          <button
            className="activity-clear-btn"
            onClick={clearLogs}
            disabled={logs.length === 0}
          >
            Clear All Logs
          </button>
        </div>
      </section>

      {selectedLog && (
        <div
          className="activity-modal-overlay"
          onClick={() => setSelectedLog(null)}
        >
          <div
            className="activity-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <h3>Activity Details</h3>

            <p><strong>Admin:</strong> {selectedLog.admin}</p>
            <p><strong>Action:</strong> {selectedLog.action}</p>
            <p><strong>Target:</strong> {selectedLog.target}</p>
            <p><strong>Category:</strong> {selectedLog.category}</p>
            <p><strong>Date:</strong> {selectedLog.date}</p>
            <p><strong>Time:</strong> {selectedLog.time}</p>
            <p><strong>Details:</strong> {selectedLog.details}</p>

            <button onClick={() => setSelectedLog(null)}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ActivityLogs;
