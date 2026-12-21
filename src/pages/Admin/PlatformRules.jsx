
import { useEffect, useState } from "react";
import {
  Users,
  UserRound,
  Image,
  Video,
  MapPin,
  MessageCircle,
  Save,
  RotateCcw,
  ShieldCheck,
  CheckCircle,
} from "lucide-react";

import "./PlatformRules.css";

const defaultRules = {
  minGroupSize: 2,
  maxGroupSize: 50,
  minRegistrationAge: 13,
  maxRegistrationAge: 100,
  minJoinAge: 13,
  maxJoinAge: 100,
  maxImageSize: 10,
  maxStorage: 500,
  maxCallParticipants: 8,
  maxCallDuration: 120,
  locationSharing: true,
  photoSharing: true,
  expenseSplitting: true,
  groupCalls: true,
  groupChat: true,
  events: true,
};

function PlatformRules() {
  const [rules, setRules] = useState(defaultRules);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const storedRules = localStorage.getItem(
      "circleup_platform_rules"
    );

    if (storedRules) {
      try {
        const parsedRules = JSON.parse(storedRules);
        setRules({ ...defaultRules, ...parsedRules });
      } catch {
        setRules(defaultRules);
      }
    }
  }, []);

  const updateRule = (key, value) => {
    setRules((previousRules) => ({
      ...previousRules,
      [key]: value,
    }));

    setSaved(false);
  };

  const handleSave = () => {
    if (
      rules.minGroupSize < 2 ||
      rules.maxGroupSize < rules.minGroupSize
    ) {
      alert("Please enter valid group size limits.");
      return;
    }

    if (
      rules.minRegistrationAge < 1 ||
      rules.maxRegistrationAge < rules.minRegistrationAge ||
      rules.minJoinAge < 1 ||
      rules.maxJoinAge < rules.minJoinAge
    ) {
      alert("Please enter valid age limits.");
      return;
    }

    if (
      rules.maxImageSize < 1 ||
      rules.maxStorage < 1 ||
      rules.maxCallParticipants < 2 ||
      rules.maxCallDuration < 1
    ) {
      alert("Please enter valid image, storage and call limits.");
      return;
    }

    localStorage.setItem(
      "circleup_platform_rules",
      JSON.stringify(rules)
    );

    setSaved(true);
  };

  const handleReset = () => {
    const confirmed = window.confirm(
      "Reset all platform rules to their default values?"
    );

    if (confirmed) {
      setRules(defaultRules);

      localStorage.setItem(
        "circleup_platform_rules",
        JSON.stringify(defaultRules)
      );

      setSaved(true);
    }
  };

  const featureItems = [
    {
      key: "groupChat",
      title: "Group Chat",
      description: "Allow members to send messages within groups.",
      icon: MessageCircle,
    },
    {
      key: "locationSharing",
      title: "Location Sharing",
      description: "Allow members to share live and one-time locations.",
      icon: MapPin,
    },
    {
      key: "photoSharing",
      title: "Photo Sharing",
      description: "Allow members to upload and share group photos.",
      icon: Image,
    },
    {
      key: "expenseSplitting",
      title: "Expense Splitting",
      description: "Allow members to create and split group expenses.",
      icon: Users,
    },
    {
      key: "groupCalls",
      title: "Audio and Video Calls",
      description: "Allow audio and video calls inside groups.",
      icon: Video,
    },
    {
      key: "events",
      title: "Group Events",
      description: "Allow members to create events and RSVP.",
      icon: CheckCircle,
    },
  ];

  return (
    <div className="platform-rules-main">
      <header className="platform-rules-header">
        <div>
          <h1>Platform Rules</h1>
          <p>Configure limits and features across CircleUp.</p>
        </div>

        <div className="platform-rules-admin">
          <ShieldCheck size={20} />
          Administrator
        </div>
      </header>

      <div className="platform-rules-notice">
        <ShieldCheck size={22} />

        <div>
          <strong>Platform Configuration</strong>
          <p>
            Configure the rules that control how members use CircleUp.
            Save your changes when you finish.
          </p>
        </div>
      </div>

      <section className="platform-rule-card">
        <div className="platform-rule-heading">
          <Users size={21} />

          <div>
            <h2>Group Size Limits</h2>
            <p>Set the minimum and maximum members per group.</p>
          </div>
        </div>

        <div className="platform-rule-fields">
          <label>
            Minimum Group Members
            <input
              type="number"
              min="2"
              value={rules.minGroupSize}
              onChange={(e) =>
                updateRule("minGroupSize", Number(e.target.value))
              }
            />
          </label>

          <label>
            Maximum Group Members
            <input
              type="number"
              min="2"
              value={rules.maxGroupSize}
              onChange={(e) =>
                updateRule("maxGroupSize", Number(e.target.value))
              }
            />
          </label>
        </div>
      </section>

      <section className="platform-rule-card">
        <div className="platform-rule-heading">
          <UserRound size={21} />

          <div>
            <h2>Age Restrictions</h2>
            <p>Configure registration and group joining age limits.</p>
          </div>
        </div>

        <div className="platform-rule-subsection">
          <h3>Registration Age</h3>

          <div className="platform-rule-fields">
            <label>
              Minimum Registration Age
              <input
                type="number"
                min="1"
                value={rules.minRegistrationAge}
                onChange={(e) =>
                  updateRule(
                    "minRegistrationAge",
                    Number(e.target.value)
                  )
                }
              />
            </label>

            <label>
              Maximum Registration Age
              <input
                type="number"
                min="1"
                value={rules.maxRegistrationAge}
                onChange={(e) =>
                  updateRule(
                    "maxRegistrationAge",
                    Number(e.target.value)
                  )
                }
              />
            </label>
          </div>
        </div>

        <div className="platform-rule-subsection">
          <h3>Group Joining Age</h3>

          <div className="platform-rule-fields">
            <label>
              Minimum Joining Age
              <input
                type="number"
                min="1"
                value={rules.minJoinAge}
                onChange={(e) =>
                  updateRule("minJoinAge", Number(e.target.value))
                }
              />
            </label>

            <label>
              Maximum Joining Age
              <input
                type="number"
                min="1"
                value={rules.maxJoinAge}
                onChange={(e) =>
                  updateRule("maxJoinAge", Number(e.target.value))
                }
              />
            </label>
          </div>
        </div>
      </section>

      <section className="platform-rule-card">
        <div className="platform-rule-heading">
          <ShieldCheck size={21} />

          <div>
            <h2>Feature Controls</h2>
            <p>Enable or disable features across the platform.</p>
          </div>
        </div>

        <div className="platform-feature-list">
          {featureItems.map((feature) => {
            const Icon = feature.icon;

            return (
              <div
                className="platform-feature-item"
                key={feature.key}
              >
                <div className="platform-feature-icon">
                  <Icon size={20} />
                </div>

                <div className="platform-feature-info">
                  <strong>{feature.title}</strong>
                  <p>{feature.description}</p>
                </div>

                <label className="platform-switch">
                  <input
                    type="checkbox"
                    checked={rules[feature.key]}
                    onChange={(e) =>
                      updateRule(feature.key, e.target.checked)
                    }
                  />

                  <span className="platform-switch-slider"></span>
                </label>
              </div>
            );
          })}
        </div>
      </section>

      <section className="platform-rule-card">
        <div className="platform-rule-heading">
          <Image size={21} />

          <div>
            <h2>Image and Storage Limits</h2>
            <p>Control image uploads and storage allowances.</p>
          </div>
        </div>

        <div className="platform-rule-fields">
          <label>
            Maximum Image Size (MB)
            <input
              type="number"
              min="1"
              value={rules.maxImageSize}
              onChange={(e) =>
                updateRule("maxImageSize", Number(e.target.value))
              }
            />
          </label>

          <label>
            Maximum Storage (MB)
            <input
              type="number"
              min="1"
              value={rules.maxStorage}
              onChange={(e) =>
                updateRule("maxStorage", Number(e.target.value))
              }
            />
          </label>
        </div>
      </section>

      <section className="platform-rule-card">
        <div className="platform-rule-heading">
          <Video size={21} />

          <div>
            <h2>Audio and Video Call Limits</h2>
            <p>Configure call participation and duration.</p>
          </div>
        </div>

        <div className="platform-rule-fields">
          <label>
            Maximum Call Participants
            <input
              type="number"
              min="2"
              value={rules.maxCallParticipants}
              onChange={(e) =>
                updateRule(
                  "maxCallParticipants",
                  Number(e.target.value)
                )
              }
            />
          </label>

          <label>
            Maximum Call Duration (Minutes)
            <input
              type="number"
              min="1"
              value={rules.maxCallDuration}
              onChange={(e) =>
                updateRule(
                  "maxCallDuration",
                  Number(e.target.value)
                )
              }
            />
          </label>
        </div>
      </section>

      <div className="platform-rules-actions">
        <button
          className="platform-reset-button"
          onClick={handleReset}
        >
          <RotateCcw size={17} />
          Reset Defaults
        </button>

        <button
          className="platform-save-button"
          onClick={handleSave}
        >
          <Save size={17} />
          Save Changes
        </button>
      </div>

      {saved && (
        <div className="platform-saved-message">
          <CheckCircle size={18} />
          Platform rules saved successfully!
        </div>
      )}

      <footer className="platform-rules-footer">
        CircleUp Admin Portal · Platform Configuration
      </footer>
    </div>
  );
}

export default PlatformRules;
