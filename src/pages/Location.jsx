
import { useEffect, useRef, useState } from "react";
import {
  MapPin,
  Navigation,
  Radio,
  Square,
  Clock,
  Copy,
  LocateFixed,
  ShieldCheck,
} from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

function Location() {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const markerRef = useRef(null);
  const watchIdRef = useRef(null);
  const timerRef = useRef(null);

  const [location, setLocation] = useState(null);
  const [sharing, setSharing] = useState(false);
  const [duration, setDuration] = useState("15");
  const [remaining, setRemaining] = useState(0);
  const [status, setStatus] = useState("Location not detected yet.");
  const [copied, setCopied] = useState(false);

  // Initialize the map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current).setView([20, 0], 2);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    mapRef.current = map;

    return () => {
      if (watchIdRef.current !== null) {
        navigator.geolocation.clearWatch(watchIdRef.current);
      }

      if (timerRef.current) {
        clearInterval(timerRef.current);
      }

      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Update the map whenever the location changes
  useEffect(() => {
    if (!location || !mapRef.current) return;

    const position = [location.latitude, location.longitude];

    mapRef.current.setView(position, 16);

    if (markerRef.current) {
      markerRef.current.setLatLng(position);
    } else {
      const customIcon = L.divIcon({
        className: "circleup-map-marker",
        html: '<div class="location-marker-dot"></div>',
        iconSize: [24, 24],
        iconAnchor: [12, 12],
      });

      markerRef.current = L.marker(position, {
        icon: customIcon,
      }).addTo(mapRef.current);

      markerRef.current.bindPopup("Your current location");
    }
  }, [location]);

  // Get a single location
  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setStatus("Geolocation is not supported by this browser.");
      return;
    }

    setStatus("Getting your current location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        setStatus("Your current location was detected.");
      },
      (error) => {
        setStatus(error.message || "Unable to get your location.");
      },
      {
        enableHighAccuracy: true,
        timeout: 15000,
        maximumAge: 0,
      }
    );
  };

  // Stop live location sharing
  const stopSharing = () => {
    if (watchIdRef.current !== null) {
      navigator.geolocation.clearWatch(watchIdRef.current);
      watchIdRef.current = null;
    }

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    setSharing(false);
    setRemaining(0);
    setStatus("Live location tracking stopped.");
  };

  // Start live location tracking
  const startSharing = () => {
    if (!navigator.geolocation) {
      setStatus("Geolocation is not supported by this browser.");
      return;
    }

    if (watchIdRef.current !== null) return;

    setStatus("Starting live location tracking...");

    const minutes = Number(duration);
    const endTime = Date.now() + minutes * 60 * 1000;

    setRemaining(minutes * 60);
    setSharing(true);

    watchIdRef.current = navigator.geolocation.watchPosition(
      (position) => {
        setLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
          accuracy: position.coords.accuracy,
        });

        setStatus("Live location tracking is active.");
      },
      (error) => {
        setStatus(error.message || "Unable to track your location.");
        stopSharing();
      },
      {
        enableHighAccuracy: true,
        maximumAge: 5000,
        timeout: 15000,
      }
    );

    timerRef.current = setInterval(() => {
      const secondsLeft = Math.max(
        0,
        Math.ceil((endTime - Date.now()) / 1000)
      );

      setRemaining(secondsLeft);

      if (secondsLeft <= 0) {
        stopSharing();
      }
    }, 1000);
  };

  // Copy one-time location coordinates
  const copyLocation = async () => {
    if (!location) {
      setStatus("Get your location first.");
      return;
    }

    const link = `https://www.openstreetmap.org/?mlat=${location.latitude}&mlon=${location.longitude}#map=16/${location.latitude}/${location.longitude}`;

    try {
      await navigator.clipboard.writeText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setStatus("Could not copy the location link.");
    }
  };

  const formatTime = (seconds) => {
    const minutes = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  return (
    <div className="location-page">
      <div className="location-header">
        <div>
          <span className="location-eyebrow">CIRCLEUP FEATURES</span>
          <h1>Location Sharing</h1>
          <p>Stay connected and let your group know where you are.</p>
        </div>

        <div className="location-security">
          <ShieldCheck size={18} />
          <span>Location permission required</span>
        </div>
      </div>

      <div className="location-layout">
        <section className="location-map-card">
          <div className="location-map-heading">
            <div>
              <h2>Live Map</h2>
              <p>View your current position</p>
            </div>

            <span className={sharing ? "location-live" : "location-offline"}>
              <span></span>
              {sharing ? "LIVE" : "NOT SHARING"}
            </span>
          </div>

          <div className="location-map" ref={mapContainerRef}></div>

          <div className="location-map-footer">
            <MapPin size={17} />
            {location
              ? `${location.latitude.toFixed(5)}, ${location.longitude.toFixed(5)}`
              : "Your location will appear here"}
          </div>
        </section>

        <aside className="location-controls">
          <div className="location-control-card">
            <div className="location-card-icon">
              <LocateFixed size={22} />
            </div>

            <h2>Current Location</h2>
            <p>Detect your current location using your device.</p>

            <button
              className="location-primary-btn"
              onClick={getCurrentLocation}
            >
              <Navigation size={17} />
              Get My Location
            </button>
          </div>

          <div className="location-control-card">
            <div className="location-card-icon">
              <Radio size={22} />
            </div>

            <h2>Live Location</h2>
            <p>Keep updating your position for a selected duration.</p>

            <label className="location-label" htmlFor="sharing-duration">
              Sharing duration
            </label>

            <select
              id="sharing-duration"
              value={duration}
              onChange={(event) => setDuration(event.target.value)}
              disabled={sharing}
            >
              <option value="15">15 minutes</option>
              <option value="60">1 hour</option>
              <option value="480">8 hours</option>
            </select>

            {sharing ? (
              <>
                <div className="location-countdown">
                  <Clock size={18} />
                  <span>Time remaining</span>
                  <strong>{formatTime(remaining)}</strong>
                </div>

                <button
                  className="location-stop-btn"
                  onClick={stopSharing}
                >
                  <Square size={16} />
                  Stop Sharing
                </button>
              </>
            ) : (
              <button
                className="location-primary-btn"
                onClick={startSharing}
              >
                <Radio size={17} />
                Start Live Sharing
              </button>
            )}
          </div>

          <div className="location-control-card location-pin-card">
            <div className="location-card-icon">
              <MapPin size={22} />
            </div>

            <h2>One-Time Location Pin</h2>
            <p>Copy a map link for your current location.</p>

            <button
              className="location-secondary-btn"
              onClick={copyLocation}
              disabled={!location}
            >
              <Copy size={17} />
              {copied ? "Copied!" : "Copy Location Link"}
            </button>
          </div>
        </aside>
      </div>

      <div className="location-status">
        <div className="location-status-icon">
          <ShieldCheck size={20} />
        </div>

        <div>
          <strong>Location Status</strong>
          <p>{status}</p>
          {location && (
            <small>
              Accuracy: approximately {Math.round(location.accuracy)} metres
            </small>
          )}
        </div>
      </div>
    </div>
  );
}

export default Location;
