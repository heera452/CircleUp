import { useParams } from "react-router-dom";
import ModulePage from "../components/common/ModulePage";

export default function GroupDetails() {
  const { id } = useParams();

  return <ModulePage
    title={`Group Details – ${id}`}
    description="View and manage your group."
    features={["View members", "Manage invitations", "Share memories", "Track expenses", "Create events"]}
  />;
}