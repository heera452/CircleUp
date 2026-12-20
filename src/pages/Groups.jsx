import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Plus,
  Search,
  X,
  ArrowRight,
  UsersRound,
  Lock,
  Globe,
  Sparkles
} from "lucide-react";

const initialGroups = [
  {
    id: 1,
    name: "Weekend Squad",
    description: "Friends, fun and unforgettable weekends.",
    members: 8,
    type: "Private",
    category: "Friends",
    color: "purple"
  },
  {
    id: 2,
    name: "College Crew",
    description: "Our college memories and daily updates.",
    members: 12,
    type: "Private",
    category: "College",
    color: "pink"
  },
  {
    id: 3,
    name: "Travel Buddies",
    description: "Planning trips and exploring new places.",
    members: 5,
    type: "Public",
    category: "Travel",
    color: "orange"
  }
];

function Groups() {
  const navigate = useNavigate();

  const [groups, setGroups] = useState(() => {
  const savedGroups = localStorage.getItem("circleup_groups");

  if (savedGroups) {
    try {
      return JSON.parse(savedGroups);
    } catch {
      return initialGroups;
    }
  }

  return initialGroups;
});
useEffect(() => {
  localStorage.setItem("circleup_groups", JSON.stringify(groups));
}, [groups]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [groupName, setGroupName] = useState("");
  const [description, setDescription] = useState("");
  const [groupType, setGroupType] = useState("Private");
  const [message, setMessage] = useState("");

  const filteredGroups = useMemo(() => {
    return groups.filter((group) =>
      group.name.toLowerCase().includes(search.toLowerCase()) ||
      group.description.toLowerCase().includes(search.toLowerCase())
    );
  }, [groups, search]);

  const createGroup = (e) => {
    e.preventDefault();

    if (!groupName.trim()) {
      setMessage("Please enter a group name.");
      return;
    }

    const newGroup = {
      id: Date.now(),
      name: groupName.trim(),
      description: description.trim() || "A new CircleUp community.",
      members: 1,
      type: groupType,
      category: "New group",
      color: "green"
    };

    setGroups((previousGroups) => [newGroup, ...previousGroups]);
    setGroupName("");
    setDescription("");
    setGroupType("Private");
    setMessage("");
    setShowModal(false);
  };

  return (
    <div className="groups-page">
      <header className="groups-header">
        <div>
          <span className="groups-eyebrow">YOUR COMMUNITIES</span>
          <h1>My Groups</h1>
          <p>Bring your people together in one place.</p>
        </div>

        <button
          className="groups-create-button"
          onClick={() => setShowModal(true)}
        >
          <Plus size={18} />
          Create group
        </button>
      </header>

      <section className="groups-banner">
        <div>
          <span><Sparkles size={15} /> YOUR CIRCLE, YOUR SPACE</span>
          <h2>Better together.</h2>
          <p>Create communities, share experiences and stay connected.</p>
        </div>
        <div className="groups-banner-icon">
          <UsersRound size={65} />
        </div>
      </section>

      <section className="groups-summary">
        <div className="groups-summary-card">
          <div className="groups-summary-icon"><Users size={21} /></div>
          <div>
            <strong>{groups.length}</strong>
            <span>Total groups</span>
          </div>
        </div>

        <div className="groups-summary-card">
          <div className="groups-summary-icon"><Globe size={21} /></div>
          <div>
            <strong>
              {groups.filter((group) => group.type === "Public").length}
            </strong>
            <span>Public groups</span>
          </div>
        </div>

        <div className="groups-summary-card">
          <div className="groups-summary-icon"><Lock size={21} /></div>
          <div>
            <strong>
              {groups.filter((group) => group.type === "Private").length}
            </strong>
            <span>Private groups</span>
          </div>
        </div>
      </section>

      <section className="groups-list-section">
        <div className="groups-list-heading">
          <div>
            <h2>All your groups</h2>
            <p>Manage and explore your communities.</p>
          </div>

          <div className="groups-search">
            <Search size={18} />
            <input
              type="text"
              placeholder="Search groups..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {filteredGroups.length > 0 ? (
          <div className="groups-grid">
            {filteredGroups.map((group) => (
              <article className="group-card" key={group.id}>
                <div className={`group-card-top ${group.color}`}>
                  <div className="group-card-avatar">
                    <UsersRound size={27} />
                  </div>
                  <span className="group-type">
                    {group.type === "Private" ? (
                      <><Lock size={12} /> Private</>
                    ) : (
                      <><Globe size={12} /> Public</>
                    )}
                  </span>
                </div>

                <div className="group-card-content">
                  <span className="group-category">{group.category}</span>
                  <h3>{group.name}</h3>
                  <p>{group.description}</p>

                  <div className="group-card-footer">
                    <span><Users size={15} /> {group.members} members</span>
                    <button
                      onClick={() => navigate(`/groups/${group.id}`)}
                      aria-label={`View ${group.name}`}
                    >
                      <ArrowRight size={18} />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="groups-empty">
            <UsersRound size={35} />
            <h3>No groups found</h3>
            <p>Try another search or create a new group.</p>
          </div>
        )}
      </section>

      {showModal && (
        <div
          className="groups-modal-overlay"
          onClick={() => setShowModal(false)}
        >
          <div
            className="groups-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="groups-modal-heading">
              <div>
                <h2>Create a group</h2>
                <p>Start your own CircleUp community.</p>
              </div>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowModal(false)}
                aria-label="Close"
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={createGroup}>
              <label htmlFor="groupName">Group name</label>
              <input
                id="groupName"
                type="text"
                placeholder="e.g. Weekend Squad"
                value={groupName}
                onChange={(e) => setGroupName(e.target.value)}
                maxLength={50}
                required
              />

              <label htmlFor="groupDescription">Description</label>
              <textarea
                id="groupDescription"
                placeholder="What is this group about?"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                maxLength={180}
              />

              <label htmlFor="groupType">Group privacy</label>
              <select
                id="groupType"
                value={groupType}
                onChange={(e) => setGroupType(e.target.value)}
              >
                <option value="Private">Private group</option>
                <option value="Public">Public group</option>
              </select>

              {message && <p className="groups-form-error">{message}</p>}

              <button type="submit" className="groups-submit-button">
                <Plus size={17} /> Create group
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Groups;
