
import { useRef, useState } from "react";
import {
  ImagePlus,
  Images,
  Heart,
  Trash2,
  X,
  Plus,
  Upload,
  CalendarDays,
  Image as ImageIcon,
} from "lucide-react";

const initialMemories = [];

function Memories() {
  const fileInputRef = useRef(null);

  const [memories, setMemories] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("circleup_memories")) || initialMemories;
    } catch {
      return initialMemories;
    }
  });

  const [album, setAlbum] = useState("All Memories");
  const [caption, setCaption] = useState("");
  const [selectedAlbum, setSelectedAlbum] = useState("General");
  const [showUpload, setShowUpload] = useState(false);
  const [previewMemory, setPreviewMemory] = useState(null);
  const [error, setError] = useState("");

  const albums = [
    "General",
    "Friends",
    "College",
    "Travel",
    "Events",
  ];

  const saveMemories = (updatedMemories) => {
    setMemories(updatedMemories);

    try {
      localStorage.setItem(
        "circleup_memories",
        JSON.stringify(updatedMemories)
      );
    } catch {
      setError("Storage is full. Try uploading a smaller image.");
    }
  };

  const handleFiles = (event) => {
    const files = Array.from(event.target.files || []);
    setError("");

    if (!files.length) return;

    const imageFiles = files.filter((file) =>
      file.type.startsWith("image/")
    );

    if (imageFiles.length !== files.length) {
      setError("Please select image files only.");
      event.target.value = "";
      return;
    }

    const tooLarge = imageFiles.some(
      (file) => file.size > 5 * 1024 * 1024
    );

    if (tooLarge) {
      setError("Each image must be 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    const availableSlots = Math.max(0, 30 - memories.length);
    const selectedFiles = imageFiles.slice(0, availableSlots);

    if (selectedFiles.length === 0) {
      setError("You have reached the 30-photo demo limit.");
      event.target.value = "";
      return;
    }

    if (selectedFiles.length < imageFiles.length) {
      setError("Only the first available photos were selected.");
    }

    let completed = 0;
    const newMemories = [];

    selectedFiles.forEach((file) => {
      const reader = new FileReader();

      reader.onload = () => {
        newMemories.push({
          id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
          image: reader.result,
          caption: caption.trim() || file.name.replace(/\.[^/.]+$/, ""),
          album: selectedAlbum,
          date: new Date().toLocaleDateString(),
          createdAt: Date.now(),
        });

        completed += 1;

        if (completed === selectedFiles.length) {
          saveMemories([...newMemories, ...memories]);
          setCaption("");
          setShowUpload(false);

          if (fileInputRef.current) {
            fileInputRef.current.value = "";
          }
        }
      };

      reader.onerror = () => {
        completed += 1;

        if (completed === selectedFiles.length) {
          setError("Some images could not be read.");
          if (newMemories.length) {
            saveMemories([...newMemories, ...memories]);
          }
        }
      };

      reader.readAsDataURL(file);
    });
  };

  const deleteMemory = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this memory?"
    );

    if (!confirmed) return;

    const updatedMemories = memories.filter(
      (memory) => memory.id !== id
    );

    saveMemories(updatedMemories);
    setPreviewMemory(null);
  };

  const filteredMemories =
    album === "All Memories"
      ? memories
      : memories.filter((memory) => memory.album === album);

  const albumCounts = (name) =>
    name === "All Memories"
      ? memories.length
      : memories.filter((memory) => memory.album === name).length;

  return (
    <div className="memories-page">
      <div className="memories-header">
        <div>
          <span className="memories-eyebrow">YOUR GROUP MOMENTS</span>
          <h1>Memories</h1>
          <p>Keep your favourite moments together in one place.</p>
        </div>

        <button
          className="memory-upload-button"
          onClick={() => setShowUpload(true)}
        >
          <ImagePlus size={19} />
          Add Memories
        </button>
      </div>

      <div className="memories-stats">
        <div className="memory-stat-card">
          <div className="memory-stat-icon purple">
            <Images size={22} />
          </div>
          <div>
            <strong>{memories.length}</strong>
            <span>Total Photos</span>
          </div>
        </div>

        <div className="memory-stat-card">
          <div className="memory-stat-icon pink">
            <Heart size={22} />
          </div>
          <div>
            <strong>{albums.length}</strong>
            <span>Albums</span>
          </div>
        </div>

        <div className="memory-stat-card">
          <div className="memory-stat-icon orange">
            <CalendarDays size={22} />
          </div>
          <div>
            <strong>
              {memories.length
                ? new Date(memories[0].createdAt).toLocaleDateString()
                : "—"}
            </strong>
            <span>Latest Memory</span>
          </div>
        </div>
      </div>

      <div className="memories-section-heading">
        <div>
          <h2>Photo Gallery</h2>
          <p>Browse your saved memories.</p>
        </div>
      </div>

      <div className="memory-album-tabs">
        {["All Memories", ...albums].map((name) => (
          <button
            key={name}
            className={album === name ? "active" : ""}
            onClick={() => setAlbum(name)}
          >
            {name}
            <span>{albumCounts(name)}</span>
          </button>
        ))}
      </div>

      {error && (
        <div className="memory-error">
          {error}
          <button onClick={() => setError("")}>
            <X size={15} />
          </button>
        </div>
      )}

      {filteredMemories.length > 0 ? (
        <div className="memory-grid">
          {filteredMemories.map((memory) => (
            <article className="memory-card" key={memory.id}>
              <button
                className="memory-image-button"
                onClick={() => setPreviewMemory(memory)}
                aria-label={`View ${memory.caption}`}
              >
                <img src={memory.image} alt={memory.caption} />
              </button>

              <div className="memory-card-details">
                <div>
                  <h3>{memory.caption}</h3>
                  <span>{memory.album}</span>
                </div>

                <button
                  className="memory-delete-button"
                  onClick={() => deleteMemory(memory.id)}
                  aria-label="Delete memory"
                >
                  <Trash2 size={17} />
                </button>
              </div>

              <div className="memory-date">
                <CalendarDays size={13} />
                {memory.date}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="memory-empty">
          <div className="memory-empty-icon">
            <ImageIcon size={35} />
          </div>

          <h2>No memories yet</h2>
          <p>
            Upload your favourite photos and start building your group
            memories.
          </p>

          <button
            className="memory-upload-button"
            onClick={() => setShowUpload(true)}
          >
            <Plus size={18} />
            Upload Your First Photo
          </button>
        </div>
      )}

      {showUpload && (
        <div
          className="memory-modal-overlay"
          onClick={() => setShowUpload(false)}
        >
          <div
            className="memory-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="memory-modal-header">
              <div>
                <h2>Add Memories</h2>
                <p>Upload photos to your gallery.</p>
              </div>

              <button
                className="memory-close-button"
                onClick={() => setShowUpload(false)}
              >
                <X size={20} />
              </button>
            </div>

            <label className="memory-form-label">
              Photo caption
            </label>

            <input
              type="text"
              placeholder="Give your memory a title..."
              value={caption}
              onChange={(event) => setCaption(event.target.value)}
              maxLength={100}
            />

            <label className="memory-form-label">
              Select album
            </label>

            <select
              value={selectedAlbum}
              onChange={(event) => setSelectedAlbum(event.target.value)}
            >
              {albums.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>

            <button
              className="memory-dropzone"
              onClick={() => fileInputRef.current?.click()}
            >
              <div className="memory-dropzone-icon">
                <Upload size={25} />
              </div>
              <strong>Choose photos from your device</strong>
              <span>Images only · Maximum 5 MB per photo</span>
            </button>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              multiple
              hidden
              onChange={handleFiles}
            />

            <p className="memory-upload-note">
              You can select multiple photos at once. Each photo will use
              the caption and album selected above.
            </p>

            <button
              className="memory-cancel-button"
              onClick={() => setShowUpload(false)}
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {previewMemory && (
        <div
          className="memory-preview-overlay"
          onClick={() => setPreviewMemory(null)}
        >
          <div
            className="memory-preview-content"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="memory-preview-close"
              onClick={() => setPreviewMemory(null)}
            >
              <X size={22} />
            </button>

            <img
              src={previewMemory.image}
              alt={previewMemory.caption}
            />

            <div className="memory-preview-details">
              <div>
                <h2>{previewMemory.caption}</h2>
                <p>
                  {previewMemory.album} · {previewMemory.date}
                </p>
              </div>

              <button
                className="memory-delete-button"
                onClick={() => deleteMemory(previewMemory.id)}
              >
                <Trash2 size={18} />
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Memories;
