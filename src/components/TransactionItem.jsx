import React from "react";

export default function TransactionItem({ t }) {
  return (
    <div className="flex justify-between p-3 bg-white shadow rounded-xl">
      <div>
        <p>{t.category}</p>
        <p className="text-sm">{t.date}</p>
      </div>
      <div>
        <p>₹{t.amount}</p>
        <p className="text-sm">{t.type}</p>
      </div>
    </div>
  );
}