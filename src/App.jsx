import React, { useState, useEffect, useMemo } from "react";
import Header from "./components/Header";
import SummaryCards from "./components/SummaryCards";
import Insights from "./components/Insights";
import Transactions from "./components/Transactions";
import Filters from "./components/Filters";

import useDarkMode from "./hooks/useDarkMode";
import useLocalStorage from "./hooks/useLocalStorage";
import { exportCSV } from "./utils/exportCSV";
import { fetchTransactions } from "./services/mockApi";

export default function App() {
  const [transactions, setTransactions] = useState([]);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState("viewer");
  const [typeFilter, setTypeFilter] = useState("all");

  const { dark, setDark } = useDarkMode();

  useLocalStorage("transactions", transactions, setTransactions);

  useEffect(() => {
    fetchTransactions().then(data => setTransactions(data));
  }, []);

  const filtered = useMemo(() => {
    return transactions.filter(t =>
      t.category.toLowerCase().includes(search.toLowerCase()) &&
      (typeFilter === "all" || t.type === typeFilter)
    );
  }, [transactions, search, typeFilter]);

  const income = transactions.filter(t => t.type === "income").reduce((a,b)=>a+b.amount,0);
  const expense = transactions.filter(t => t.type === "expense").reduce((a,b)=>a+b.amount,0);
  const balance = income - expense;

  const highestCategory = useMemo(() => {
    const map = {};
    transactions.forEach(t => {
      if(t.type === "expense") {
        map[t.category] = (map[t.category] || 0) + t.amount;
      }
    });
    return Object.entries(map).sort((a,b)=>b[1]-a[1])[0]?.[0] || "-";
  }, [transactions]);

   return (
    <div className="p-6 space-y-6">
      <Header role={role} setRole={setRole} />

      <button onClick={() => setDark(!dark)}>
        Toggle Dark Mode
      </button>

      <SummaryCards balance={balance} income={income} expense={expense} />

      <Insights highestCategory={highestCategory} balance={balance} />

      <div className="flex gap-2">
        <Filters typeFilter={typeFilter} setTypeFilter={setTypeFilter} />
        <button onClick={() => exportCSV(transactions)}>
          Export CSV
        </button>
      </div>

      <Transactions
        filtered={filtered}
        search={search}
        setSearch={setSearch}
        role={role}
      />
    </div>
  );
}