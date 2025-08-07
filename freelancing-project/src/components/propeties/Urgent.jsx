import React, { useState, useRef, useEffect } from "react";
import { AlertCircle, Signal, Check } from "lucide-react";

const priorityOptions = [
  { id: 0, label: "Urgent", icon: <AlertCircle className="w-4 h-4 text-red-500" /> },
  { id: 1, label: "No priority", icon: "---" },
  { id: 2, label: "High", icon: <Signal className="w-4 h-4 text-orange-500 rotate-180" /> },
  { id: 3, label: "Medium", icon: <Signal className="w-4 h-4 text-yellow-500 rotate-180" /> },
  { id: 4, label: "Low", icon: <Signal className="w-4 h-4 text-gray-400 rotate-180" /> },
];

const Urgent = () => {
  const [selectedPriority, setSelectedPriority] = useState(priorityOptions[0]);
  const [open, setOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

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

  const filteredOptions = priorityOptions.filter((priority) =>
    priority.label.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative w-64 text-sm" ref={dropdownRef}>
      <button
        className="w-full px-1 py-2 flex items-center justify-between"
        onClick={() => setOpen(!open)}
      >
        <span className="flex items-center gap-2">
          {typeof selectedPriority.icon === "string" ? (
            <span className="text-gray-500">{selectedPriority.icon}</span>
          ) : (
            selectedPriority.icon
          )}
          {selectedPriority.label}
        </span>
      </button>

      {open && (
        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded shadow-lg">
          <input
            type="text"
            placeholder="Search priority..."
            className="w-full px-3 py-2 border-b border-gray-200 focus:outline-none"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />

          <ul className="max-h-60 overflow-y-auto">
            {filteredOptions.map((priority) => (
              <li
                key={priority.id}
                className={`flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-gray-100 ${
                  selectedPriority.id === priority.id ? "bg-gray-100" : ""
                }`}
                onClick={() => {
                  setSelectedPriority(priority);
                  setOpen(false);
                  setSearchTerm("");
                }}
              >
                <div className="flex items-center gap-2">
                  {typeof priority.icon === "string" ? (
                    <span className="text-gray-500">{priority.icon}</span>
                  ) : (
                    priority.icon
                  )}
                  {priority.label}
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  {selectedPriority.id === priority.id && (
                    <Check className="w-4 h-4 text-green-500" />
                  )}
                  <span>{priority.id}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default Urgent;
