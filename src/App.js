import React, { useState } from "react";
import Header from "./components/Header";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";
import "./App.css";

function App() {
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses([...expenses, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses(expenses.filter(item => item.id !== id));
  };

  const total = expenses.reduce(
    (sum, item) => sum + item.amount,
    0
  );

  return (
    <div className="container">
      <Header />
      <ExpenseForm addExpense={addExpense} />
      <h2>Total: ₹{total}</h2>
      <ExpenseList
        expenses={expenses}
        deleteExpense={deleteExpense}
      />
    </div>
  );
}

export default App;
