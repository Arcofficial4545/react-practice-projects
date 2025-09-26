import React from "react";
import BudgetDashboard from "./components/BudgetDashboard";
import data from "./transactions.json";

export default function App() {
  return <BudgetDashboard transactions={data} />;
}
