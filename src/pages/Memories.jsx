
import { useEffect, useState } from "react";
import {
  ImagePlus,
  Trash2,
  Heart,
  X,
  Images,
  Plus,
  Search,
} from "lucide-react";
import "./Memories.css";

const STORAGE_KEY = "circleup_memories";

function Memories() {
  const [memories, setMemories] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  const [album, setAlbum] = useState("All");
  const [search, setSearch] = useState("");
  const [caption, setCaption] = useState("");
  const [selectedImage, setSelectedImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [showUpload, setShowUpload] = useState(false);

  const albums = ["All", "General", "Friends", "College", "Travel", "Events"];

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(memories));
  }, [memories]);

  const handleImageChange = (event) => {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please select an image file.");
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("Image size should be below 5MB.");
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      setSelectedImage(reader.result);
    };

    reader.readAsDataURL(file);
  };

  const addMemory = () => {
    if (!selectedImage) {
      alert("Please select a photo.");
      return;
    }

    const newMemory = {
      id: Date.now(),
      image: selectedImage,
      caption: caption.trim(),
      album: album === "All" ? "General" : album,
      date: new Date().toLocaleDateString(),
      liked: false,
    };

    setMemories((previous) => [newMemory, ...previous]);
    setSelectedImage(null);
    setCaption("");
    setShowUpload(false);
  };

  const deleteMemory = (id) => {
    if (window.confirm("Are you sure you want to delete this memory?")) {
      setMemories((previous) =>
        previous.filter((memory) => memory.id !== id)
      );

      if (preview?.id === id) {
        setPreview(null);
      }
    }
  };

  const toggleLike = (id) => {
    setMemories((previous) =>
      previous.map((memory) =>
        memory.id === id
          ? { ...memory, liked: !memory.liked }
          : memory
      )
    );
  };

  const filteredMemories = memories.filter((memory) => {
    const matchesAlbum =
      album === "All" || memory.album === album;

    const matchesSearch = memory.caption
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesAlbum && matchesSearch;
  });

  return (
    <div className="memories-page">
      <div className="memories-header">
        <div>
          <span className="memories-subtitle">YOUR SPECIAL MOMENTS</span>
          <h1>Memories</h1>
          <p>Keep your favourite moments together in one place.</p>
        </div>

        <button
          className="memory-upload-btn"
          onClick={() => setShowUpload(true)}
        >
          <ImagePlus size={19} />
          Add Memory
        </button>
      </div>

      <div className="memory-stats">
        <div className="memory-stat-card">
          <Images size={24} />
          <div>
            <h3>{memories.length}</h3>
            <p>Total Memories</p>
          </div>
        </div>

        <div className="memory-stat-card">
          <Heart size={24} />
          <div>
            <h3>{memories.filter((memory) => memory.liked).length}</h3>
            <p>Favourite Memories</p>
          </div>
        </div>

        <div className="memory-stat-card">
          <Images size={24} />
          <div>
            <h3>{new Set(memories.map((memory) => memory.album)).size}</h3>
            <p>Albums</p>
          </div>
        </div>
      </div>

      <div className="memory-toolbar">
        <div className="memory-album-tabs">
          {albums.map((item) => (
            <button
              key={item}
              className={album === item ? "active" : ""}
              onClick={() => setAlbum(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="memory-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search captions..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>
      </div>

      {filteredMemories.length === 0 ? (
        <div className="memory-empty">
          <Images size={55} />
          <h2>No memories found</h2>
          <p>Upload your favourite photos and start collecting memories.</p>

          <button
            className="memory-upload-btn"
            onClick={() => setShowUpload(true)}
          >
            <Plus size={18} />
            Upload Your First Memory
          </button>
        </div>
      ) : (
        <div className="memory-grid">
          {filteredMemories.map((memory) => (
            <div className="memory-card" key={memory.id}>
              <div
                className="memory-image-wrapper"
                onClick={() => setPreview(memory)}
              >
                <img src={memory.image} alt={memory.caption || "Memory"} />

                <span className="memory-album-badge">
                  {memory.album}
                </span>
              </div>

              <div className="memory-card-content">
                <div>
                  <h3>{memory.caption || "Untitled Memory"}</h3>
                  <p>{memory.date}</p>
                </div>

                <div className="memory-card-actions">
                  <button
                    className={memory.liked ? "liked" : ""}
                    onClick={() => toggleLike(memory.id)}
                    title="Favourite"
                  >
                    <Heart size={19} fill={memory.liked ? "currentColor" : "none"} />
                  </button>

                  <button
                    onClick={() => deleteMemory(memory.id)}
                    title="Delete memory"
                  >
                    <Trash2 size={19} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {showUpload && (
        <div className="memory-modal-overlay">
          <div className="memory-modal">
            <div className="memory-modal-header">
              <h2>Add New Memory</h2>
              <button onClick={() => setShowUpload(false)}>
                <X size={22} />
              </button>
            </div>

            <label className="memory-file-label">
              <ImagePlus size={35} />
              <span>Select a photo</span>
              <small>PNG, JPG or JPEG · Maximum 5MB</small>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
            </label>

            {selectedImage && (
              <img
                className="memory-upload-preview"
                src={selectedImage}
                alt="Selected preview"
              />
            )}

            <label className="memory-input-label">
              Caption
              <input
                type="text"
                placeholder="Write something about this moment..."
                value={caption}
                onChange={(event) => setCaption(event.target.value)}
              />
            </label>

            <label className="memory-input-label">
              Select Album
              <select
                value={album === "All" ? "General" : album}
                onChange={(event) => setAlbum(event.target.value)}
              >
                {albums.filter((item) => item !== "All").map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </label>

            <div className="memory-modal-actions">
              <button
                className="memory-cancel-btn"
                onClick={() => {
                  setShowUpload(false);
                  setSelectedImage(null);
                  setCaption("");
                }}
              >
                Cancel
              </button>

              <button className="memory-save-btn" onClick={addMemory}>
                Save Memory
              </button>
            </div>
          </div>
        </div>
      )}

      {preview && (
        <div
          className="memory-preview-overlay"
          onClick={() => setPreview(null)}
        >
          <button
            className="memory-preview-close"
            onClick={() => setPreview(null)}
          >
            <X size={25} />
          </button>

          <div
            className="memory-preview-content"
            onClick={(event) => event.stopPropagation()}
          >
            <img src={preview.image} alt={preview.caption || "Memory"} />
            <h3>{preview.caption || "Untitled Memory"}</h3>
            <p>{preview.album} · {preview.date}</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Memories;
