
import { useEffect, useRef, useState } from "react";
import {
  Video,
  VideoOff,
  Mic,
  MicOff,
  Phone,
  PhoneOff,
  Users,
  Volume2,
  AlertCircle,
} from "lucide-react";
import "./Calls.css";

function Calls() {
  const [groups, setGroups] = useState([]);
  const [selectedGroup, setSelectedGroup] = useState("");
  const [callType, setCallType] = useState("video");
  const [callActive, setCallActive] = useState(false);
  const [micOn, setMicOn] = useState(true);
  const [cameraOn, setCameraOn] = useState(true);
  const [callError, setCallError] = useState("");
  const [callStatus, setCallStatus] = useState("Ready to call");

  const videoRef = useRef(null);
  const streamRef = useRef(null);

  useEffect(() => {
    try {
      const savedGroups =
        JSON.parse(localStorage.getItem("circleup_groups")) || [];

      setGroups(savedGroups);

      if (savedGroups.length > 0) {
        setSelectedGroup(String(savedGroups[0].id));
      }
    } catch {
      setGroups([]);
    }
  }, []);

  useEffect(() => {
    if (videoRef.current && streamRef.current) {
      videoRef.current.srcObject = streamRef.current;
    }
  }, [callActive, cameraOn]);

  const selectedGroupName =
    groups.find((group) => String(group.id) === selectedGroup)?.name ||
    "Select a group";

  const startCall = async () => {
    setCallError("");

    if (!selectedGroup) {
      setCallError("Please create or select a group first.");
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setCallError(
        "Camera and microphone access is unavailable. Use localhost or HTTPS in a supported browser."
      );
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: callType === "video",
      });

      streamRef.current = stream;
      setMicOn(true);
      setCameraOn(callType === "video");
      setCallActive(true);
      setCallStatus(
        callType === "video" ? "Video call started" : "Audio call started"
      );
    } catch (error) {
      console.error("Media access error:", error);

      if (error.name === "NotAllowedError") {
        setCallError("Please allow camera and microphone permissions.");
      } else if (error.name === "NotFoundError") {
        setCallError("No suitable camera or microphone was found.");
      } else {
        setCallError("Could not access your camera or microphone.");
      }
    }
  };

  const toggleMic = () => {
    if (!streamRef.current) return;

    const nextValue = !micOn;
    streamRef.current.getAudioTracks().forEach((track) => {
      track.enabled = nextValue;
    });
    setMicOn(nextValue);
  };

  const toggleCamera = () => {
    if (!streamRef.current) return;

    const nextValue = !cameraOn;
    streamRef.current.getVideoTracks().forEach((track) => {
      track.enabled = nextValue;
    });
    setCameraOn(nextValue);
  };

  const endCall = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }

    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }

    setCallActive(false);
    setMicOn(true);
    setCameraOn(true);
    setCallStatus("Call ended");
    setCallError("");
  };

  useEffect(() => {
    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
      }
    };
  }, []);

  return (
    <div className="calls-page">
      <div className="calls-header">
        <div>
          <p className="calls-eyebrow">STAY CONNECTED</p>
          <h1>Audio & Video Calls</h1>
          <p className="calls-subtitle">
            Catch up with your friends and make memories together.
          </p>
        </div>
        <div className="calls-header-icon">
          <Video size={25} />
        </div>
      </div>

      {!callActive ? (
        <div className="call-start-layout">
          <div className="call-intro-card">
            <div className="call-illustration">
              <Users size={54} />
              <span className="call-illustration-dot">●</span>
            </div>
            <h2>Bring your group closer</h2>
            <p>
              Start an audio or video call and connect with your group.
            </p>
            <div className="call-status">
              <span className="call-status-dot" />
              {callStatus}
            </div>
          </div>

          <div className="call-setup-card">
            <h2>Start a call</h2>
            <p className="call-setup-description">
              Choose a group and your preferred call type.
            </p>

            <label htmlFor="call-group">Select group</label>
            <select
              id="call-group"
              value={selectedGroup}
              onChange={(event) => setSelectedGroup(event.target.value)}
            >
              <option value="">Choose a group</option>
              {groups.map((group) => (
                <option key={group.id} value={String(group.id)}>
                  {group.name}
                </option>
              ))}
            </select>

            {groups.length === 0 && (
              <p className="call-hint">
                Create a group in My Groups before starting a call.
              </p>
            )}

            <label>Call type</label>
            <div className="call-type-options">
              <button
                className={callType === "audio" ? "active" : ""}
                onClick={() => setCallType("audio")}
              >
                <Mic size={20} />
                <span>Audio call</span>
              </button>

              <button
                className={callType === "video" ? "active" : ""}
                onClick={() => setCallType("video")}
              >
                <Video size={20} />
                <span>Video call</span>
              </button>
            </div>

            {callError && (
              <div className="call-error">
                <AlertCircle size={17} />
                <span>{callError}</span>
              </div>
            )}

            <button
              className="start-call-btn"
              onClick={startCall}
              disabled={groups.length === 0}
            >
              <Phone size={19} />
              Start {callType === "video" ? "Video" : "Audio"} Call
            </button>

            <p className="call-privacy-note">
              Your browser will ask for camera and microphone permission.
            </p>
          </div>
        </div>
      ) : (
        <div className="active-call-screen">
          <div className="active-call-header">
            <div>
              <span className="live-call-dot" />
              <span>Call in progress</span>
              <h2>{selectedGroupName}</h2>
            </div>
            <span className="call-type-label">
              {callType === "video" ? "Video call" : "Audio call"}
            </span>
          </div>

          <div className="call-video-area">
            {callType === "video" ? (
              <video
                ref={videoRef}
                className="local-video"
                autoPlay
                muted
                playsInline
              />
            ) : (
              <div className="audio-call-visual">
                <div className="audio-avatar">
                  <Users size={48} />
                </div>
                <h2>{selectedGroupName}</h2>
                <p>Audio call</p>
                <Volume2 size={25} />
              </div>
            )}

            {callType === "video" && !cameraOn && (
              <div className="camera-off-message">
                <VideoOff size={35} />
                <p>Your camera is off</p>
              </div>
            )}

            <div className="local-user-label">You</div>
          </div>

          <div className="call-controls">
            <button
              className={!micOn ? "control-off" : ""}
              onClick={toggleMic}
              title={micOn ? "Mute microphone" : "Turn microphone on"}
            >
              {micOn ? <Mic size={21} /> : <MicOff size={21} />}
              <span>{micOn ? "Mute" : "Unmute"}</span>
            </button>

            {callType === "video" && (
              <button
                className={!cameraOn ? "control-off" : ""}
                onClick={toggleCamera}
                title={cameraOn ? "Turn camera off" : "Turn camera on"}
              >
                {cameraOn ? <Video size={21} /> : <VideoOff size={21} />}
                <span>{cameraOn ? "Camera off" : "Camera on"}</span>
              </button>
            )}

            <button className="end-call-btn" onClick={endCall}>
              <PhoneOff size={21} />
              <span>End call</span>
            </button>
          </div>

          <p className="call-demo-note">
            This is your local camera/microphone preview. Other group members
            cannot join until the WebRTC and backend signaling features are
            connected.
          </p>
        </div>
      )}
    </div>
  );
}

export default Calls;
