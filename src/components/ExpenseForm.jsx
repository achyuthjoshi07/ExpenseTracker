import React, { useState } from "react";

function ExpenseForm({ addExpense }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const handleSubmit = () => {
    if (!title || !amount) return;

    const expense = {
      id: Date.now(),
      title,
      amount: Number(amount),
    };

    addExpense(expense);

    setTitle("");
    setAmount("");
  };

  return (
    <>
      <input
        type="text"
        placeholder="Expense Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        type="number"
        placeholder="Amount"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
      />

      <button onClick={handleSubmit}>
        Add Expense
      </button>
    </>
  );
}

export default ExpenseForm;