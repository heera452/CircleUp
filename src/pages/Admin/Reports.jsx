
import { useEffect, useMemo, useState } from "react";
import {
  Search,
  Eye,
  CheckCircle,
  XCircle,
  Clock,
  AlertTriangle,
  X,
} from "lucide-react";
import "./Reports.css";

const sampleReports = [
  {
    id: 1,
    reporter: "Arun Kumar",
    reported: "Rahul",
    type: "User",
    reason: "Harassment",
    description: "This user is repeatedly sending inappropriate messages.",
    date: "2026-12-20",
    status: "Pending",
  },
  {
    id: 2,
    reporter: "Priya",
    reported: "Weekend Squad",
    type: "Group",
    reason: "Inappropriate group name",
    description: "The group name may violate community guidelines.",
    date: "2026-12-19",
    status: "Pending",
  },
  {
    id: 3,
    reporter: "Karthik",
    reported: "Suspicious message",
    type: "Message",
    reason: "Spam",
    description: "Repeated promotional messages were shared in the group.",
    date: "2026-12-18",
    status: "Resolved",
  },
  {
    id: 4,
    reporter: "Meena",
    reported: "Uploaded photo",
    type: "Photo",
    reason: "Inappropriate content",
    description: "The uploaded photo may contain inappropriate content.",
    date: "2026-12-17",
    status: "Pending",
  },
  {
    id: 5,
    reporter: "Vijay",
    reported: "Travel Buddies",
    type: "Group",
    reason: "Fake information",
    description: "The group appears to be sharing misleading information.",
    date: "2026-12-16",
    status: "Dismissed",
  },
];

function Reports() {
  const [reports, setReports] = useState(() => {
    try {
      const saved = localStorage.getItem("circleup_reports");
      return saved ? JSON.parse(saved) : sampleReports;
    } catch {
      return sampleReports;
    }
  });

  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");
  const [selectedReport, setSelectedReport] = useState(null);

  useEffect(() => {
    localStorage.setItem("circleup_reports", JSON.stringify(reports));
  }, [reports]);

  const filteredReports = useMemo(() => {
    return reports.filter((report) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        report.reporter.toLowerCase().includes(searchText) ||
        report.reported.toLowerCase().includes(searchText) ||
        report.reason.toLowerCase().includes(searchText) ||
        report.type.toLowerCase().includes(searchText);

      const matchesFilter =
        filter === "All" || report.status === filter;

      return matchesSearch && matchesFilter;
    });
  }, [reports, search, filter]);

  const pendingCount = reports.filter(
    (report) => report.status === "Pending"
  ).length;

  const resolvedCount = reports.filter(
    (report) => report.status === "Resolved"
  ).length;

  const dismissedCount = reports.filter(
    (report) => report.status === "Dismissed"
  ).length;

  const updateStatus = (id, status) => {
    setReports((previous) =>
      previous.map((report) =>
        report.id === id ? { ...report, status } : report
      )
    );

    setSelectedReport(null);
  };

  return (
    <div className="admin-main">
      <header className="admin-topbar">
        <div>
          <h2>Reports & Moderation</h2>
          <p>Review and manage community reports.</p>
        </div>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <span>Admin</span>
        </div>
      </header>

      <section className="reports-stats">
        <div className="reports-stat-card">
          <div className="reports-stat-icon pending">
            <Clock size={21} />
          </div>
          <div>
            <p>Pending Reports</p>
            <h2>{pendingCount}</h2>
          </div>
        </div>

        <div className="reports-stat-card">
          <div className="reports-stat-icon resolved">
            <CheckCircle size={21} />
          </div>
          <div>
            <p>Resolved Reports</p>
            <h2>{resolvedCount}</h2>
          </div>
        </div>

        <div className="reports-stat-card">
          <div className="reports-stat-icon dismissed">
            <XCircle size={21} />
          </div>
          <div>
            <p>Dismissed Reports</p>
            <h2>{dismissedCount}</h2>
          </div>
        </div>
      </section>

      <section className="reports-content">
        <div className="reports-heading">
          <div>
            <h3>Community Reports</h3>
            <p>Review reported content and take action.</p>
          </div>

          <span className="reports-total">
            {filteredReports.length} Reports
          </span>
        </div>

        <div className="reports-toolbar">
          <div className="reports-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search reports..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <select
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
            className="reports-filter"
          >
            <option value="All">All Reports</option>
            <option value="Pending">Pending</option>
            <option value="Resolved">Resolved</option>
            <option value="Dismissed">Dismissed</option>
          </select>
        </div>

        <div className="reports-table-wrapper">
          <table className="reports-table">
            <thead>
              <tr>
                <th>Reporter</th>
                <th>Reported Item</th>
                <th>Type</th>
                <th>Reason</th>
                <th>Date</th>
                <th>Status</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredReports.map((report) => (
                <tr key={report.id}>
                  <td>{report.reporter}</td>
                  <td>{report.reported}</td>
                  <td>{report.type}</td>
                  <td>{report.reason}</td>
                  <td>{report.date}</td>
                  <td>
                    <span
                      className={`report-status ${report.status.toLowerCase()}`}
                    >
                      {report.status}
                    </span>
                  </td>
                  <td>
                    <button
                      className="report-view-btn"
                      onClick={() => setSelectedReport(report)}
                    >
                      <Eye size={16} />
                      Review
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredReports.length === 0 && (
            <div className="reports-empty">
              <AlertTriangle size={28} />
              <p>No reports found.</p>
            </div>
          )}
        </div>
      </section>

      {selectedReport && (
        <div
          className="report-modal-overlay"
          onClick={() => setSelectedReport(null)}
        >
          <div
            className="report-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="report-modal-header">
              <div>
                <h3>Review Report</h3>
                <p>Report #{selectedReport.id}</p>
              </div>

              <button
                className="report-close-btn"
                onClick={() => setSelectedReport(null)}
                aria-label="Close report"
              >
                <X size={21} />
              </button>
            </div>

            <div className="report-details">
              <div>
                <span>Reporter</span>
                <strong>{selectedReport.reporter}</strong>
              </div>

              <div>
                <span>Reported Item</span>
                <strong>{selectedReport.reported}</strong>
              </div>

              <div>
                <span>Report Type</span>
                <strong>{selectedReport.type}</strong>
              </div>

              <div>
                <span>Reason</span>
                <strong>{selectedReport.reason}</strong>
              </div>

              <div>
                <span>Date</span>
                <strong>{selectedReport.date}</strong>
              </div>

              <div>
                <span>Current Status</span>
                <strong>{selectedReport.status}</strong>
              </div>
            </div>

            <div className="report-description">
              <span>Description</span>
              <p>{selectedReport.description}</p>
            </div>

            {selectedReport.status === "Pending" ? (
              <div className="report-modal-actions">
                <button
                  className="report-resolve-btn"
                  onClick={() =>
                    updateStatus(selectedReport.id, "Resolved")
                  }
                >
                  <CheckCircle size={17} />
                  Resolve
                </button>

                <button
                  className="report-dismiss-btn"
                  onClick={() =>
                    updateStatus(selectedReport.id, "Dismissed")
                  }
                >
                  <XCircle size={17} />
                  Dismiss
                </button>
              </div>
            ) : (
              <p className="report-completed-message">
                This report has already been{" "}
                {selectedReport.status.toLowerCase()}.
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Reports;
