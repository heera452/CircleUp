
import { useEffect, useState } from "react";
import { Copy, Mail, Phone, Check, X, Send, Users } from "lucide-react";

function Invitations() {
  const [groups] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_groups")) || [];
    } catch {
      return [];
    }
  });

  const [invitations, setInvitations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_invitations")) || [];
    } catch {
      return [];
    }
  });

  const [groupId, setGroupId] = useState("");
  const [contact, setContact] = useState("");
  const [method, setMethod] = useState("email");
  const [message, setMessage] = useState("");

  useEffect(() => {
    localStorage.setItem(
      "circleup_invitations",
      JSON.stringify(invitations)
    );
  }, [invitations]);

  const sendInvitation = (e) => {
    e.preventDefault();

    if (!groupId || !contact.trim()) {
      alert("Please select a group and enter an email or phone number.");
      return;
    }

    const selectedGroup = groups.find(
      (group) => String(group.id) === groupId
    );

    const newInvitation = {
      id: Date.now(),
      groupId,
      groupName: selectedGroup?.name || "Unknown Group",
      contact: contact.trim(),
      method,
      status: "Pending",
      date: new Date().toLocaleDateString(),
      link: `${window.location.origin}/join/${Date.now()}`,
    };

    setInvitations((previous) => [newInvitation, ...previous]);
    setContact("");
    setMessage("Invitation created successfully!");
  };

  const updateStatus = (id, status) => {
    setInvitations((previous) =>
      previous.map((invite) =>
        invite.id === id ? { ...invite, status } : invite
      )
    );
  };

  const copyLink = async (link) => {
    try {
      await navigator.clipboard.writeText(link);
      alert("Invitation link copied!");
    } catch {
      alert("Could not copy the link. Please copy it manually.");
    }
  };

  const pendingCount = invitations.filter(
    (invite) => invite.status === "Pending"
  ).length;

  return (
    <div className="invitations-page">
      <div className="invitations-heading">
        <div>
          <h1>Group Invitations</h1>
          <p>Invite people and manage your group invitations.</p>
        </div>
      </div>

      <div className="invitation-stats">
        <div className="invitation-stat-card">
          <Users size={23} />
          <div>
            <h2>{invitations.length}</h2>
            <p>Total Invitations</p>
          </div>
        </div>

        <div className="invitation-stat-card">
          <Mail size={23} />
          <div>
            <h2>{pendingCount}</h2>
            <p>Pending Invitations</p>
          </div>
        </div>
      </div>

      <div className="invitation-form-card">
        <h2>Invite Someone</h2>
        <p>Choose a group and enter the person's contact details.</p>

        {groups.length === 0 ? (
          <p className="invitation-message">
            Create a group first before sending an invitation.
          </p>
        ) : (
          <form onSubmit={sendInvitation}>
            <label>Select Group</label>
            <select
              value={groupId}
              onChange={(e) => setGroupId(e.target.value)}
              required
            >
              <option value="">Choose a group</option>
              {groups.map((group) => (
                <option key={group.id} value={group.id}>
                  {group.name}
                </option>
              ))}
            </select>

            <label>Invitation Method</label>
            <div className="invitation-methods">
              <button
                type="button"
                className={method === "email" ? "active" : ""}
                onClick={() => setMethod("email")}
              >
                <Mail size={17} /> Email
              </button>

              <button
                type="button"
                className={method === "phone" ? "active" : ""}
                onClick={() => setMethod("phone")}
              >
                <Phone size={17} /> Phone
              </button>
            </div>

            <label>
              {method === "email" ? "Email Address" : "Phone Number"}
            </label>

            <input
              type={method === "email" ? "email" : "tel"}
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={
                method === "email"
                  ? "example@email.com"
                  : "Enter phone number"
              }
              required
            />

            <button className="send-invitation-button" type="submit">
              <Send size={17} />
              Create Invitation
            </button>

            {message && (
              <p className="invitation-message">{message}</p>
            )}
          </form>
        )}
      </div>

      <div className="invitation-list-card">
        <div className="invitation-list-heading">
          <div>
            <h2>Sent Invitations</h2>
            <p>Track your invitation status.</p>
          </div>
        </div>

        {invitations.length === 0 ? (
          <div className="invitation-empty">
            <Mail size={35} />
            <h3>No invitations yet</h3>
            <p>Your created invitations will appear here.</p>
          </div>
        ) : (
          invitations.map((invite) => (
            <div className="invitation-row" key={invite.id}>
              <div className="invitation-avatar">
                {invite.contact.charAt(0).toUpperCase()}
              </div>

              <div className="invitation-info">
                <h3>{invite.contact}</h3>
                <p>{invite.groupName} · {invite.method}</p>
                <small>{invite.date}</small>
              </div>

              <span
                className={`invitation-status ${invite.status.toLowerCase()}`}
              >
                {invite.status}
              </span>

              <button
                className="copy-invitation-button"
                onClick={() => copyLink(invite.link)}
                title="Copy invitation link"
              >
                <Copy size={17} />
              </button>

              {invite.status === "Pending" && (
                <div className="invitation-actions">
                  <button
                    onClick={() => updateStatus(invite.id, "Accepted")}
                    title="Accept"
                  >
                    <Check size={17} />
                  </button>
                  <button
                    onClick={() => updateStatus(invite.id, "Declined")}
                    title="Decline"
                  >
                    <X size={17} />
                  </button>
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Invitations;
