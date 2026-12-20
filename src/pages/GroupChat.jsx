
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Users,
  Send,
  Search,
  MessageCircle,
  ArrowLeft,
  MoreVertical,
  Paperclip,
  Smile
} from "lucide-react";

function GroupChat() {
  const navigate = useNavigate();

  const [groups] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_groups")) || [];
    } catch {
      return [];
    }
  });

  const [activeGroup, setActiveGroup] = useState(
    groups.length > 0 ? String(groups[0].id) : ""
  );

  const [messages, setMessages] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_messages")) || {};
    } catch {
      return {};
    }
  });

  const [messageText, setMessageText] = useState("");
  const [searchText, setSearchText] = useState("");

  const selectedGroup = groups.find(
    (group) => String(group.id) === activeGroup
  );

  const groupMessages = messages[activeGroup] || [];

  useEffect(() => {
    localStorage.setItem(
      "circleup_messages",
      JSON.stringify(messages)
    );
  }, [messages]);

  const sendMessage = (e) => {
    e.preventDefault();

    if (!messageText.trim() || !activeGroup) return;

    const newMessage = {
      id: Date.now(),
      text: messageText.trim(),
      sender: "You",
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit"
      }),
      date: new Date().toLocaleDateString()
    };

    setMessages((previous) => ({
      ...previous,
      [activeGroup]: [
        ...(previous[activeGroup] || []),
        newMessage
      ]
    }));

    setMessageText("");
  };

  const filteredGroups = groups.filter((group) =>
    group.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="group-chat-page">

      {/* CHAT SIDEBAR */}
      <aside className="chat-sidebar">

        <div className="chat-sidebar-header">
          <div>
            <h1>Group Chats</h1>
            <p>Stay connected with your circles</p>
          </div>
          <MessageCircle size={25} />
        </div>

        <div className="chat-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search groups..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>

        <div className="chat-group-list">
          {filteredGroups.length === 0 ? (
            <div className="chat-no-groups">
              <Users size={28} />
              <p>No groups found.</p>
            </div>
          ) : (
            filteredGroups.map((group) => (
              <button
                className={`chat-group-item ${
                  activeGroup === String(group.id) ? "selected" : ""
                }`}
                key={group.id}
                onClick={() => setActiveGroup(String(group.id))}
              >
                <div
                  className="chat-group-avatar"
                  style={{ background: group.color || "#7456d8" }}
                >
                  {group.name.charAt(0).toUpperCase()}
                </div>

                <div className="chat-group-info">
                  <h3>{group.name}</h3>
                  <p>
                    {groupMessages.length > 0 &&
                    activeGroup === String(group.id)
                      ? "Open conversation"
                      : `${group.members || 1} members`}
                  </p>
                </div>
              </button>
            ))
          )}
        </div>

        <button
          className="chat-back-button"
          onClick={() => navigate("/groups")}
        >
          <ArrowLeft size={17} />
          Back to Groups
        </button>

      </aside>

      {/* CHAT MAIN AREA */}
      <main className="chat-main">

        {selectedGroup ? (
          <>
            <header className="chat-header">
              <div className="chat-header-group">
                <div
                  className="chat-group-avatar"
                  style={{
                    background: selectedGroup.color || "#7456d8"
                  }}
                >
                  {selectedGroup.name.charAt(0).toUpperCase()}
                </div>

                <div>
                  <h2>{selectedGroup.name}</h2>
                  <p>
                    {selectedGroup.members || 1} members
                  </p>
                </div>
              </div>

              <button
                className="chat-more-button"
                aria-label="More options"
              >
                <MoreVertical size={21} />
              </button>
            </header>

            <div className="chat-messages">

              {groupMessages.length === 0 ? (
                <div className="chat-welcome">
                  <div className="chat-welcome-icon">
                    <MessageCircle size={32} />
                  </div>

                  <h2>Welcome to {selectedGroup.name}!</h2>

                  <p>
                    Start the conversation. Send your first message
                    to the group.
                  </p>
                </div>
              ) : (
                groupMessages.map((message) => (
                  <div
                    className={`chat-message ${
                      message.sender === "You" ? "my-message" : ""
                    }`}
                    key={message.id}
                  >
                    <div className="chat-message-avatar">
                      {message.sender.charAt(0).toUpperCase()}
                    </div>

                    <div className="chat-message-content">
                      <div className="chat-message-meta">
                        <strong>{message.sender}</strong>
                        <span>{message.time}</span>
                      </div>

                      <div className="chat-message-bubble">
                        {message.text}
                      </div>
                    </div>
                  </div>
                ))
              )}

            </div>

            <form className="chat-input-area" onSubmit={sendMessage}>
              <button
                type="button"
                className="chat-attachment-button"
                title="Attachments (coming later)"
              >
                <Paperclip size={20} />
              </button>

              <input
                type="text"
                placeholder={`Message ${selectedGroup.name}...`}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
              />

              <button
                type="button"
                className="chat-attachment-button"
                title="Emoji (coming later)"
              >
                <Smile size={20} />
              </button>

              <button
                type="submit"
                className="chat-send-button"
                disabled={!messageText.trim()}
                aria-label="Send message"
              >
                <Send size={19} />
              </button>
            </form>
          </>
        ) : (
          <div className="chat-empty-state">
            <MessageCircle size={45} />
            <h2>No groups available</h2>
            <p>Create a group before starting a conversation.</p>

            <button onClick={() => navigate("/groups")}>
              Go to My Groups
            </button>
          </div>
        )}

      </main>
    </div>
  );
}

export default GroupChat;
