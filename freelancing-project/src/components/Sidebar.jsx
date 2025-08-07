import React, { useState } from "react";
import { Link, Cable, CopySlash, Circle, Plus, Box } from "lucide-react";
import Todo from "./propeties/Todo";
import Urgent from "./propeties/Urgent";
import LabelFeature from "./propeties/LabelFeatures";
import AddProject from "./propeties/AddProject";


function Sidebar() {
  const [open, setOpen] = useState(false);
  const [add, setAdd] = useState(false);
  const [selected, setSelected] = useState(null);

  return (
    <div className="bg-neutral-100 px-6 py-2.5 shadow-sm w-full text-neutral-700 fixed h-full">
  
      <div className="flex items-center border-gray-300 gap-[120px]">
        <p className="text-sm font-semibold cursor-pointer">Properties</p>
        <div className="flex gap-4 cursor-pointer">
          <Link className="w-4 h-4" />
          <Cable className="w-4 h-4" />
          <CopySlash className="w-4 h-4" />
        </div>
      </div>

     
      <div>
       
        <div className="flex items-center pt-10">
          <p className="text-sm text-gray-700 font-medium cursor-pointer">
            <Todo />
          </p>
        </div>

      
        <div className="flex items-center pt-4">
          <p className="text-sm text-gray-700 font-medium cursor-pointer">
            <Urgent />
          </p>
        </div>

       
        <div className="flex gap-2 py-3 px-1">
          <img
            src="/public/unsub.jpg"
            alt="User"
            className="w-6 h-6 rounded-full"
          />
          <button className="text-gray-900 cursor-pointer">Unsubscribe</button>
        </div>

        
        <div>
          <p className="py-4 px-1">Label</p>
          <div className="flex items-center gap-2.5">
            <div className="flex items-center gap-1 border border-gray-700 rounded-2xl px-2 py-1">
              <Circle
                size={16}
                className={`rounded-2xl ${selected?.iconColor || "bg-purple-600"}`}
              />
              <p className="text-sm text-gray-800">{selected?.label || "Feature"}</p>
            </div>

            <div className="relative">
              <Plus onClick={() => setOpen(!open)} className="cursor-pointer" />
              <LabelFeature
                selected={selected}
                setSelected={setSelected}
                open={open}
                setOpen={setOpen}
              />
            </div>
          </div>
        </div>

       
        <div className="py-8 px-1">
          <p className="">Projects</p>
          <div>
            <div className="flex items-center gap-1 relative">
              <Box onClick={() => setAdd(!add)} className="cursor-pointer" />
              <p className="py-4 px-1 cursor-pointer" onClick={() => setAdd(!add)}>
                Assign
              </p>
            </div>
            {add && (
              <div className="bg-neutral-200 py-1 rounded-md">
                <AddProject />
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Sidebar;
