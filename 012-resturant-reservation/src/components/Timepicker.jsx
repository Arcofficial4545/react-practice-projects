import React, { useMemo } from "react";

export default function TimePicker({ open, value, onSelect, onClose }) {
  if (!open) return null;

  const times = useMemo(() => {
    const list = [];
    for (let h = 0; h < 24; h++) {
      for (let m of [0, 30]) {
        const hh = h % 12 === 0 ? 12 : h % 12;
        const ap = h < 12 ? "AM" : "PM";
        list.push(`${hh}:${m === 0 ? "00" : "30"} ${ap}`);
      }
    }
    return list;
  }, []);

  return (
    <div className="absolute top-full left-0 mt-2 z-50 w-44 rounded-lg bg-white p-2 shadow-lg max-h-60 overflow-y-auto">
      {times.map((t) => (
        <button
          key={t}
          onClick={() => { onSelect(t); onClose?.(); }}
          className={`block w-full text-left px-3 py-2 rounded ${
            t === value ? "bg-blue-100 font-semibold" : "hover:bg-gray-100"
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  );
}






