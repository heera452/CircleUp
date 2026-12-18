import ModulePage from "../components/common/ModulePage";

export default function Events() {
  return <ModulePage
    title="Events"
    description="Plan activities with your group."
    features={["Create events", "Set date and location", "RSVP", "Event reminders"]}
  />;
}