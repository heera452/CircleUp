
import { useEffect, useState } from "react";
import {
  CalendarDays,
  MapPin,
  Clock,
  Plus,
  Trash2,
  Users,
  X,
  Check,
  CircleHelp,
  Ban,
} from "lucide-react";
import "./Events.css";

const today = new Date().toISOString().split("T")[0];

function Events() {
  const [events, setEvents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_events")) || [];
    } catch {
      return [];
    }
  });

  const [groups, setGroups] = useState([]);
  const [showForm, setShowForm] = useState(false);

  const [form, setForm] = useState({
    title: "",
    description: "",
    groupId: "",
    date: "",
    time: "",
    location: "",
  });

  useEffect(() => {
    localStorage.setItem("circleup_events", JSON.stringify(events));
  }, [events]);

  useEffect(() => {
    try {
      const savedGroups = JSON.parse(
        localStorage.getItem("circleup_groups")
      ) || [];
      setGroups(savedGroups);

      if (savedGroups.length > 0) {
        setForm((old) => ({
          ...old,
          groupId: String(savedGroups[0].id),
        }));
      }
    } catch {
      setGroups([]);
    }
  }, []);

  const updateForm = (event) => {
    const { name, value } = event.target;
    setForm((old) => ({ ...old, [name]: value }));
  };

  const createEvent = (event) => {
    event.preventDefault();

    if (
      !form.title.trim() ||
      !form.groupId ||
      !form.date ||
      !form.time ||
      !form.location.trim()
    ) {
      alert("Please fill in all required fields.");
      return;
    }

    const selectedGroup = groups.find(
      (group) => String(group.id) === String(form.groupId)
    );

    const newEvent = {
      id: Date.now(),
      title: form.title.trim(),
      description: form.description.trim(),
      groupId: form.groupId,
      groupName: selectedGroup?.name || "My Group",
      date: form.date,
      time: form.time,
      location: form.location.trim(),
      rsvp: "Maybe",
      createdAt: new Date().toISOString(),
    };

    setEvents((old) => [newEvent, ...old]);

    setForm({
      title: "",
      description: "",
      groupId: groups.length ? String(groups[0].id) : "",
      date: "",
      time: "",
      location: "",
    });

    setShowForm(false);
  };

  const updateRsvp = (eventId, status) => {
    setEvents((old) =>
      old.map((item) =>
        item.id === eventId ? { ...item, rsvp: status } : item
      )
    );
  };

  const deleteEvent = (eventId) => {
    if (window.confirm("Are you sure you want to delete this event?")) {
      setEvents((old) => old.filter((item) => item.id !== eventId));
    }
  };

  const getRsvpCount = (status) =>
    events.filter((item) => item.rsvp === status).length;

  const sortedEvents = [...events].sort(
    (a, b) =>
      new Date(`${a.date}T${a.time}`) -
      new Date(`${b.date}T${b.time}`)
  );

  return (
    <div className="events-page">
      <div className="events-header">
        <div>
          <p className="events-eyebrow">MAKE PLANS TOGETHER</p>
          <h1>Events & Gatherings</h1>
          <p className="events-subtitle">
            Plan meetups, celebrate moments and bring your groups together.
          </p>
        </div>

        <button
          className="events-create-btn"
          onClick={() => setShowForm(true)}
        >
          <Plus size={18} /> Create Event
        </button>
      </div>

      <div className="events-stats">
        <div className="event-stat-card">
          <CalendarDays size={22} />
          <div>
            <h3>{events.length}</h3>
            <p>Total Events</p>
          </div>
        </div>

        <div className="event-stat-card">
          <Check size={22} />
          <div>
            <h3>{getRsvpCount("Going")}</h3>
            <p>Going</p>
          </div>
        </div>

        <div className="event-stat-card">
          <CircleHelp size={22} />
          <div>
            <h3>{getRsvpCount("Maybe")}</h3>
            <p>Maybe</p>
          </div>
        </div>

        <div className="event-stat-card">
          <Ban size={22} />
          <div>
            <h3>{getRsvpCount("Not Going")}</h3>
            <p>Not Going</p>
          </div>
        </div>
      </div>

      <div className="events-section-heading">
        <div>
          <h2>Your Events</h2>
          <p>Events created for your groups</p>
        </div>
      </div>

      {sortedEvents.length === 0 ? (
        <div className="events-empty">
          <div className="events-empty-icon">
            <CalendarDays size={34} />
          </div>
          <h2>No events yet</h2>
          <p>
            Create your first event and invite your group to join.
          </p>
          <button
            className="events-create-btn"
            onClick={() => setShowForm(true)}
          >
            <Plus size={18} /> Create Your First Event
          </button>
        </div>
      ) : (
        <div className="events-grid">
          {sortedEvents.map((item) => (
            <div className="event-card" key={item.id}>
              <div className="event-card-top">
                <span className="event-group-tag">{item.groupName}</span>
                <button
                  className="event-delete-btn"
                  onClick={() => deleteEvent(item.id)}
                  title="Delete event"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <h3>{item.title}</h3>

              {item.description && (
                <p className="event-description">{item.description}</p>
              )}

              <div className="event-details">
                <p>
                  <CalendarDays size={17} />
                  {new Date(`${item.date}T00:00:00`).toLocaleDateString(
                    "en-IN",
                    {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    }
                  )}
                </p>

                <p>
                  <Clock size={17} />
                  {item.time}
                </p>

                <p>
                  <MapPin size={17} />
                  {item.location}
                </p>
              </div>

              <div className="event-rsvp">
                <p>Your response</p>
                <div className="event-rsvp-buttons">
                  <button
                    className={item.rsvp === "Going" ? "selected going" : ""}
                    onClick={() => updateRsvp(item.id, "Going")}
                  >
                    <Check size={15} /> Going
                  </button>

                  <button
                    className={item.rsvp === "Maybe" ? "selected maybe" : ""}
                    onClick={() => updateRsvp(item.id, "Maybe")}
                  >
                    <CircleHelp size={15} /> Maybe
                  </button>

                  <button
                    className={
                      item.rsvp === "Not Going" ? "selected not-going" : ""
                    }
                    onClick={() => updateRsvp(item.id, "Not Going")}
                  >
                    <X size={15} /> No
                  </button>
                </div>
              </div>

              <div className="event-card-footer">
                <Users size={16} />
                <span>Your RSVP: {item.rsvp}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {showForm && (
        <div className="event-modal-overlay">
          <div className="event-modal">
            <div className="event-modal-header">
              <div>
                <h2>Create an Event</h2>
                <p>Enter the details for your group event.</p>
              </div>
              <button
                className="event-close-btn"
                onClick={() => setShowForm(false)}
              >
                <X size={21} />
              </button>
            </div>

            <form onSubmit={createEvent}>
              <label>Event Title *</label>
              <input
                name="title"
                value={form.title}
                onChange={updateForm}
                placeholder="Example: Weekend Meetup"
                required
              />

              <label>Description</label>
              <textarea
                name="description"
                value={form.description}
                onChange={updateForm}
                placeholder="Tell your group about the event..."
                rows="3"
              />

              <label>Select Group *</label>
              <select
                name="groupId"
                value={form.groupId}
                onChange={updateForm}
                required
              >
                <option value="">Choose a group</option>
                {groups.map((group) => (
                  <option key={group.id} value={String(group.id)}>
                    {group.name}
                  </option>
                ))}
              </select>

              {groups.length === 0 && (
                <p className="event-form-hint">
                  Create a group first before creating an event.
                </p>
              )}

              <div className="event-form-row">
                <div>
                  <label>Date *</label>
                  <input
                    type="date"
                    name="date"
                    min={today}
                    value={form.date}
                    onChange={updateForm}
                    required
                  />
                </div>

                <div>
                  <label>Time *</label>
                  <input
                    type="time"
                    name="time"
                    value={form.time}
                    onChange={updateForm}
                    required
                  />
                </div>
              </div>

              <label>Location *</label>
              <input
                name="location"
                value={form.location}
                onChange={updateForm}
                placeholder="Example: Coimbatore"
                required
              />

              <div className="event-form-actions">
                <button
                  type="button"
                  className="event-cancel-btn"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="events-create-btn"
                  disabled={groups.length === 0}
                >
                  <Plus size={17} /> Create Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Events;
