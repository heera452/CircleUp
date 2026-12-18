import ModulePage from "../../components/common/ModulePage";

export default function Groups() {
  return <ModulePage
    title="Manage Groups"
    description="Monitor groups across the platform."
    features={["View groups", "Monitor memberships", "Manage reported groups"]}
  />;
}