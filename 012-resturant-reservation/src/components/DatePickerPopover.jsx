
import { DayPicker } from "react-day-picker";
import "react-day-picker/dist/style.css";

export default function DatePickerPopover({ open, selected, onSelect, onClose }) {
  if (!open) return null;

  return (
    <div className="absolute top-full left-0 mt-2 z-50 bg-white shadow-lg rounded-lg p-3">
      <DayPicker
        mode="single"
        selected={selected}
        onSelect={(d) => {
          onSelect(d);
          onClose();
        }}
      />
    </div>
  );
}
