import React from 'react'

export default function PeoplePicker({ open, onSelect, onClose }) {
  if (!open) return null;

  return (
    <div className="absolute top-full left-0 mt-2 z-50">
      <div className="bg-blue-50 border border-blue-100 rounded-xl p-3 shadow-xl">
        <div className="grid grid-cols-5 gap-2">
          {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
            <button
              key={n}
              type="button"
              onClick={() => { onSelect(n); onClose(); }}
              className="h-10 w-12 rounded-lg border bg-white hover:bg-blue-100"
            >
              {n}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
