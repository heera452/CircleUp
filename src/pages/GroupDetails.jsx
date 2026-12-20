
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowLeft,
  Users,
  Lock,
  Globe,
  Plus,
  Trash2,
  Pencil,
  X,
} from "lucide-react";

function GroupDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [groups, setGroups] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("circleup_groups")
      ) || [];
    } catch {
      return [];
    }
  });

  const [showEdit, setShowEdit] = useState(false);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMember, setNewMember] = useState("");

  const group = groups.find(
    (item) => String(item.id) === id
  );

  useEffect(() => {
    localStorage.setItem(
      "circleup_groups",
      JSON.stringify(groups)
    );
  }, [groups]);

  if (!group) {
    return (
      <div className="group-details-page">
        <h2>Group not found</h2>
        <button onClick={() => navigate("/groups")}>
          Back to Groups
        </button>
      </div>
    );
  }

  const updateGroup = (updatedGroup) => {
    setGroups((previous) =>
      previous.map((item) =>
        String(item.id) === id ? updatedGroup : item
      )
    );
  };

  const addMember = () => {
    if (!newMember.trim()) return;

    const updatedGroup = {
      ...group,
      memberNames: [
        ...(group.memberNames || ["You"]),
        newMember.trim(),
      ],
    };

    updatedGroup.members = updatedGroup.memberNames.length;

    updateGroup(updatedGroup);
    setNewMember("");
    setShowAddMember(false);
  };

  const removeMember = (index) => {
    const currentMembers = group.memberNames || ["You"];

    if (index === 0) {
      alert("You cannot remove the group owner in this demo.");
      return;
    }

    const updatedMembers = currentMembers.filter(
      (_, memberIndex) => memberIndex !== index
    );

    updateGroup({
      ...group,
      memberNames: updatedMembers,
      members: updatedMembers.length,
    });
  };

  return (
    <div className="group-details-page">
      <button
        className="back-button"
        onClick={() => navigate("/groups")}
      >
        <ArrowLeft size={18} />
        Back to Groups
      </button>

      <div className="group-details-header">
        <div
          className="group-details-avatar"
          style={{ background: group.color || "#7456d8" }}
        >
          {group.name.charAt(0).toUpperCase()}
        </div>

        <div className="group-details-title">
          <h1>{group.name}</h1>
          <p>{group.description || "No description added yet."}</p>

          <div className="group-details-meta">
            <span>
              <Users size={15} />
              {group.members} members
            </span>

            <span>
              {group.type === "Public" ? (
                <Globe size={15} />
              ) : (
                <Lock size={15} />
              )}
              {group.type || "Private"}
            </span>
          </div>
        </div>

        <button
          className="edit-group-button"
          onClick={() => setShowEdit(true)}
        >
          <Pencil size={16} />
          Edit Group
        </button>
      </div>

      <div className="group-details-content">
        <div className="group-section-heading">
          <div>
            <h2>Group Members</h2>
            <p>People who are part of this group</p>
          </div>

          <button
            className="add-member-button"
            onClick={() => setShowAddMember(true)}
          >
            <Plus size={17} />
            Add Member
          </button>
        </div>

        <div className="members-list">
          {(group.memberNames || ["You"]).map(
            (member, index) => (
              <div className="member-row" key={index}>
                <div className="member-avatar">
                  {member.charAt(0).toUpperCase()}
                </div>

                <div className="member-info">
                  <h3>{member}</h3>
                  <p>
                    {index === 0 ? "Group Owner" : "Member"}
                  </p>
                </div>

                {index !== 0 && (
                  <button
                    className="remove-member-button"
                    onClick={() => removeMember(index)}
                    title="Remove member"
                  >
                    <Trash2 size={17} />
                  </button>
                )}
              </div>
            )
          )}
        </div>
      </div>

      {showAddMember && (
        <div className="group-modal-overlay">
          <div className="group-modal">
            <button
              className="modal-close"
              onClick={() => setShowAddMember(false)}
            >
              <X size={20} />
            </button>

            <h2>Add a Member</h2>
            <p>Enter the member's name for this demo.</p>

            <input
              value={newMember}
              onChange={(e) => setNewMember(e.target.value)}
              placeholder="Enter member name"
            />

            <button
              className="modal-submit"
              onClick={addMember}
            >
              Add Member
            </button>
          </div>
        </div>
      )}

      {showEdit && (
        <div className="group-modal-overlay">
          <div className="group-modal">
            <button
              className="modal-close"
              onClick={() => setShowEdit(false)}
            >
              <X size={20} />
            </button>

            <h2>Edit Group</h2>

            <label>Group Name</label>
            <input
              value={group.name}
              onChange={(e) =>
                updateGroup({ ...group, name: e.target.value })
              }
            />

            <label>Description</label>
            <input
              value={group.description || ""}
              onChange={(e) =>
                updateGroup({
                  ...group,
                  description: e.target.value,
                })
              }
              placeholder="Enter group description"
            />

            <button
              className="modal-submit"
              onClick={() => setShowEdit(false)}
            >
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default GroupDetails;
