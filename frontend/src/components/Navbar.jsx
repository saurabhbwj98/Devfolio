import React from "react";

export default function Navbar({ onSave }) {
  return (
    <header className="bg-white shadow p-4 mb-4">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-xl font-semibold">Devfolio</h1>
        <div className="flex gap-2">
          <button
            onClick={onSave}
            className="px-3 py-1 bg-slate-800 text-white rounded"
          >
            Save
          </button>
        </div>
      </div>
    </header>
  );
}
