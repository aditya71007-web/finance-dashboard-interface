import React from "react";

export default function Filters({ typeFilter, setTypeFilter }) {
  return (
    <select
      value={typeFilter}
      onChange={(e) => setTypeFilter(e.target.value)}
      className="border p-2 rounded"
    >
      <option value="all">All</option>
      <option value="income">Income</option>
      <option value="expense">Expense</option>
    </select>
  );
}