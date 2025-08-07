import React, { useState, useRef, useEffect } from "react";
import { Plus,Box } from "lucide-react";

const AddProject = () => {
  const [open, setOpen] = useState(false);
  const [showInput, setShowInput] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [projects, setProjects] = useState([]);
  const ref = useRef(null);


  useEffect(() => {
    const handler = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
        setShowInput(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  
  const handleAddProject = () => {
    if (inputValue.trim() !== "") {
      setProjects([...projects, inputValue.trim()]);
      setInputValue("");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      handleAddProject();
    }
  };

  return (
    <div className="relative" ref={ref}>

      <div
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-2 py-1 cursor-pointer rounded hover:bg-gray-100"
      >
        <Box className="w-4 h-4 text-gray-800" />
        <span className="text-sm text-gray-800 cursor-pointer">Add to project</span>
      </div>

      
      {open && (
        <div className="absolute left-[-180px] top-1 z-50 w-56 bg-white border border-gray-200 rounded-md shadow-md p-2">
          {!showInput ? (
            <div
              className="flex items-center px-3 py-2 hover:bg-gray-100 cursor-pointer rounded-md"
              onClick={() => setShowInput(true)}
            >
              <Plus className="w-4 h-4 mr-2 text-gray-800" />
              <span className="text-sm text-gray-800 cursor-pointer">Create new project...</span>
            </div>
          ) : (
            <div className="p-2">
              <input
                type="text"
                placeholder="Project name"
                className="w-full border border-gray-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-blue-400"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                autoFocus
              />
              <button
                onClick={handleAddProject}
                className="mt-2 w-full bg-blue-600 text-white text-sm py-1 rounded hover:bg-blue-700 cursor-pointer"
              >
                Add Project
              </button>
            </div>
          )}

       
          {projects.length > 0 && (
            <div className="mt-2 border-t pt-2">
              <p className="text-xs text-gray-500 px-3 mb-1 cursor-pointer">Your Projects</p>
              <ul className="max-h-32 overflow-y-auto">
                {projects.map((project, index) => (
                  <li
                    key={index}
                    className="px-3 py-1 text-sm text-gray-700 hover:bg-gray-100 rounded"
                  >
                    {project}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default AddProject;
