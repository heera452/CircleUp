import ModulePage from "../../components/common/ModulePage";

export default function Rules() {
  return <ModulePage
    title="Platform Rules"
    description="Configure CircleUp platform settings."
    features={["Minimum and maximum group size", "Age restrictions", "Image upload limits", "Call participant limits", "Enable or disable features"]}
  />;
}