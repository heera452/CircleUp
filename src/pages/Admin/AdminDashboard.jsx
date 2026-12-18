import ModulePage from "../../components/common/ModulePage";

export default function AdminDashboard() {
  return <ModulePage
    title="Admin Dashboard"
    description="Manage and monitor the CircleUp platform."
    features={["Platform overview", "User management", "Group management", "Reports", "Platform rules"]}
  />;
}