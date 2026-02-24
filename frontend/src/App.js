import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");

  const fetchExpenses = () => {
    axios.get("http://127.0.0.1:8000/api/expenses/")
      .then(res => setExpenses(res.data));
  };

  useEffect(() => {
    fetchExpenses();
  }, []);

  const addExpense = (e) => {
    e.preventDefault();
    axios.post("http://127.0.0.1:8000/api/expenses/", {
      title,
      amount,
      category,
      user: 1
    }).then(() => {
      setTitle("");
      setAmount("");
      fetchExpenses();
    });
  };

  const total = expenses.reduce(
    (sum, item) => sum + parseFloat(item.amount),
    0
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-purple-200 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-8">

        {/* Header */}
        <h1 className="text-4xl font-bold text-center text-indigo-600 mb-6">
          Smart Budget Tracker
        </h1>

        {/* Total */}
        <div className="text-center text-2xl font-semibold mb-8">
          Total Spent:
          <span className="ml-3 text-red-500">
            ${total.toFixed(2)}
          </span>
        </div>

        {/* Form */}
        <form onSubmit={addExpense} className="grid md:grid-cols-4 gap-4 mb-8">
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-400"
          >
            <option>Food</option>
            <option>Transport</option>
            <option>Bills</option>
            <option>Entertainment</option>
            <option>Other</option>
          </select>

          <button
            type="submit"
            className="bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition font-semibold"
          >
            Add
          </button>
        </form>

        {/* Expense List */}
        <div className="space-y-4">
          {expenses.map((expense) => (
            <div
              key={expense.id}
              className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl shadow-sm hover:shadow-md transition"
            >
              <div>
                <h3 className="font-semibold text-lg">{expense.title}</h3>
                <p className="text-sm text-gray-500">
                  {expense.category} • {expense.date}
                </p>
              </div>

              <div className="text-indigo-600 font-bold text-lg">
                ${expense.amount}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}

export default App;