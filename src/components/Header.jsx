import React from "react";

export default function Header({ role, setRole }) {
  return (
    <div className="flex justify-between items-center">
      <h1 className="text-2xl font-bold">Finance Dashboard</h1>
      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        className="border px-3 py-2 rounded"
      >
        <option value="viewer">Viewer</option>
        <option value="admin">Admin</option>
      </select>
    </div>
  );
}