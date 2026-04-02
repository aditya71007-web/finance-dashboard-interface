import React from "react";
import TransactionItem from "./TransactionItem";

export default function Transactions({ filtered, search, setSearch, role, addTransaction }) {
  return (
    <div>
      <div className="flex gap-2 mb-3">
        <input
          placeholder="Search..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border p-2 rounded w-full"
        />
        {role === "admin" && (
          <button onClick={addTransaction} className="bg-black text-white px-4">
            Add
          </button>
        )}
      </div>

      {filtered.length === 0 && <p>No data</p>}

      {filtered.map((t) => (
        <TransactionItem key={t.id} t={t} />
      ))}
    </div>
  );
}
