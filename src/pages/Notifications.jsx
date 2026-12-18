import ModulePage from "../components/common/ModulePage";

export default function Notifications() {
  return <ModulePage
    title="Notifications"
    description="Stay updated with your circles."
    features={["Group invitations", "Member updates", "Expense notifications", "Event reminders", "Incoming call alerts"]}
  />;
}