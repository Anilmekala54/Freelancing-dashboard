import React, { useState, useRef, useEffect } from "react";
import { Check, X, Loader, Circle } from "lucide-react";

const statusOptions = [
  { id: 1, label: "Todo", icon: <Circle className="w-4 h-4 text-gray-400 text-2xl" /> },
  { id: 2, label: "Backlog", icon: <Loader className="w-4 h-4 text-gray-500 text-2xl" /> },
  { id: 3, label: "In Progress", icon: <Circle className="w-4 h-4 text-yellow-500" /> },
  { id: 4, label: "Done", icon: <Check className="w-4 h-4 bg-blue-500 text-white rounded-2xl" /> },
  { id: 5, label: "Canceled", icon: <X className="w-4 h-4 bg-gray-500 text-amber-50 rounded-2xl" /> },
  { id: 6, label: "Duplicate", icon: <X className="w-4 h-4 bg-gray-500 text-amber-50 rounded-2xl" /> },
];

const Todo = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState(statusOptions[0]);
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const filteredOptions = statusOptions.filter((status) =>
    status.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative w-64 text-sm" ref={dropdownRef}>
      <button
        className="w-full flex items-center justify-between px-1"
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-center gap-2">
          {selectedStatus.icon}
          {selectedStatus.label}
        </span>
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg">
          <input
            type="text"
            placeholder="Change status..."
            className="w-full px-3 py-2 border-b border-gray-200 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <ul className="max-h-60 overflow-y-auto">
            {filteredOptions.map((status) => (
              <li
                key={status.id}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                  selectedStatus.id === status.id ? "bg-gray-100" : ""
                }`}
                onClick={() => {
                  setSelectedStatus(status);
                  setOpen(false);
                  setSearchTerm("");
                }}
              >
                <div className="flex items-center gap-2">
                  {status.icon}
                  {status.label}
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  {selectedStatus.id === status.id && (
                    <Check className="w-4 h-4 text-green-500" />
                  )}
                  <span>{status.id}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Todo;
