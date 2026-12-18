import ModulePage from "../components/common/ModulePage";

export default function Calls() {
  return <ModulePage
    title="Audio & Video Calls"
    description="Connect with your group."
    features={["Group audio calls", "Group video calls", "Mute microphone", "Camera controls", "Join and leave calls"]}
  />;
}