import React, { useEffect, useRef, useState } from "react";
import { Plus } from "lucide-react";

const priorityOptions = [
  { id: 0, label: "Bug", iconColor: "bg-red-500", suggestion: true, checkbox: true },
  { id: 1, label: "Feature", iconColor: "bg-purple-500", suggestion: true, checkbox: true },
  { id: 2, label: "Improvement", iconColor: "bg-blue-500", suggestion: false, checkbox: true },
];

const LabelFeature = ({ selected, setSelected, open, setOpen }) => {
  const [searchTerm, setSearchTerm] = useState("");
  const dropdownRef = useRef(null);

  const filtered = priorityOptions.filter((item) =>
    item.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    if (open) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [open, setOpen]);

  if (!open) return null;

  return (
    <div
      ref={dropdownRef}
      className="absolute z-10 mt-2 w-64 bg-white border border-gray-300 rounded-lg shadow-xl  text-sm"
    >
      <div className="flex items-center px-3 border-b border-gray-200">
        <input
          type="text"
          placeholder="Add labels..."
          className="w-full py-2 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <Plus size={16} className="text-gray-400" />
      </div>

      <div className="px-3 pt-2 pb-1 text-gray-500 text-xs font-medium">Suggestions</div>
      <ul className="max-h-40 overflow-y-auto">
        {filtered
          .filter((item) => item.suggestion)
          .map((item) => (
            <li
              key={item.id}
              className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-100"
              onClick={() => {
                setSelected(item);
                setOpen(false);
                setSearchTerm("");
              }}
            >
              <div className="flex items-center gap-2">
                {item.checkbox && (
                  <input
                    type="checkbox"
                    checked={selected?.id === item.id}
                    readOnly
                  />
                )}
                <div className={`w-2 h-2 rounded-full ${item.iconColor}`} />
                <span>{item.label}</span>
              </div>
            </li>
          ))}
      </ul>

      <div className="px-3 pt-2 pb-1 text-gray-500 text-xs font-medium">Labels</div>
      <ul>
        {filtered
          .filter((item) => !item.suggestion)
          .map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 px-3 py-2 cursor-pointer hover:bg-gray-100"
              onClick={() => {
                setSelected(item);
                setOpen(false);
                setSearchTerm("");
              }}
            >
              <div className={`w-2 h-2 rounded-full ${item.iconColor}`} />
              <span>{item.label}</span>
            </li>
          ))}
      </ul>
    </div>
  );
};

export default LabelFeature;
