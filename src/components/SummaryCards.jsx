import React from "react";

export default function SummaryCards({ balance, income, expense }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="p-4 bg-white shadow rounded-2xl">
        <p>Total Balance</p>
        <h2>₹{balance}</h2>
      </div>
      <div className="p-4 bg-white shadow rounded-2xl">
        <p>Income</p>
        <h2>₹{income}</h2>
      </div>
      <div className="p-4 bg-white shadow rounded-2xl">
        <p>Expenses</p>
        <h2>₹{expense}</h2>
      </div>
    </div>
  );
}