import ModulePage from "../components/common/ModulePage";

export default function Location() {
  return <ModulePage
    title="Location Sharing"
    description="Share your location with your group."
    features={["Live location sharing", "One-time location pin", "Interactive map", "Sharing duration", "Stop sharing"]}
  />;
}