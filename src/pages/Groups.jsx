import ModulePage from "../components/common/ModulePage";

export default function Groups() {
  return <ModulePage
    title="My Groups"
    description="Create and manage your circles."
    features={["Create groups", "Invite members", "Accept invitations", "Manage members", "Transfer ownership", "Leave groups"]}
  />;
}