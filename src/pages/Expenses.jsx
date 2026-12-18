import ModulePage from "../components/common/ModulePage";

export default function Expenses() {
  return <ModulePage
    title="Expenses"
    description="Manage and split group expenses."
    features={["Add expenses", "Equal split", "Custom split", "Percentage split", "Track balances", "Settle debts"]}
  />;
}