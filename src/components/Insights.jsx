import React from "react";

export default function Insights({ highestCategory, balance }) {
  return (
    <div className="p-4 bg-white shadow rounded-2xl">
      <h2>Insights</h2>
      <p>Highest Spending Category: <b>{highestCategory}</b></p>
      <p>Status: {balance >= 0 ? "Good" : "Overspending"}</p>
    </div>
  );
}