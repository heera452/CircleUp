import ModulePage from "../../components/common/ModulePage";

export default function Users() {
  return <ModulePage
    title="Manage Users"
    description="Manage registered CircleUp users."
    features={["View users", "Search users", "Suspend accounts", "Manage user status"]}
  />;
}