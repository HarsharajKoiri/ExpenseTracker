import "./ExpenseTracker.css";
import { ExpenseProvider } from "./context/useExpense";

import Header from "./components/Header";
import TransactionForm from "./components/TransactionForm";
import Summary from "./components/Summary";
import TransactionList from "./components/TransactionList";

function ExpenseTracker() {
  return (
    <ExpenseProvider>
      <Header />
      <div className="container">
        <TransactionForm />
        <Summary />
        <TransactionList />
      </div>
    </ExpenseProvider>
  );
}

export default ExpenseTracker;
