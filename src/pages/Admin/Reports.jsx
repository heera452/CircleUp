import ModulePage from "../../components/common/ModulePage";

export default function Reports() {
  return <ModulePage
    title="Reports"
    description="Review reports submitted by users."
    features={["View reports", "Investigate reported content", "Track report status"]}
  />;
}