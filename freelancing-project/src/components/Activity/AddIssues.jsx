import React, { useState } from "react";
import {CircleUser, Paperclip,RectangleGoggles, Calendar,Flower2, MoreHorizontal, Circle,Zap,ArrowUpFromDot } from "lucide-react";

function AddIssues({ onCreate, onClose }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleCreate = () => {
    if (!title.trim()) return;

    const newActivity = {
      id: Date.now(),
      text: description ? `${title} - ${description}` : title,
      time: new Date().toLocaleString(),
    };

    onCreate(newActivity);
    setTitle("");
    setDescription("");
    onClose();
  };

  return (
    <div className="py-4 px-2">
      <p className="text-sm text-gray-600 font-medium shadow-2xl mb-2">+ Add sub-issues</p>

      <div className="bg-white  rounded-md p-4">
      <div className="flex items-center gap-2   ">
  <Circle size={12} className="text-gray-500 cursor-pointer" />
  <input
    type="text"
    placeholder="Issue title"
    className="flex-1 text-sm font-medium border-none focus:ring-0 focus:outline-none"
    value={title}
    onChange={(e) => setTitle(e.target.value)}
  />
</div  >


        <textarea
          placeholder="Add description..."
          className="w-full text-sm text-gray-700 border-none focus:ring-0 resize-none pl-5 py-4"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        ></textarea>

        <div className="flex items-center gap-3 mt-3 pl-5">
          <Zap  size={16} className="text-gray-500 cursor-pointer"/>

          <span className="text-xs text-gray-500 font-medium">Suggestions</span>
          <div className="px-2 py-1 rounded-md bg-gray-100 text-xs text-gray-700  flex  border-dotted border">
            <img src="/public/unsub.jpg" alt="usr" className="rounded-2xl"/>
            <span className="font-semibold">@username</span>
          </div>
        </div>

        <div className="flex justify-between items-center mt-4">
          <div className="flex items-center gap-2">
           <div className="flex border-gray-300 border px-2 py-1 rounded">
               <Flower2 className="bg-amber-200 text-amber-800 p-1 w-6 h-6 rounded-md shrink-0 cursor-pointer" />
            <span className=" px-2 py-0.5 rounded   text-xs">STU</span>
           </div>
           
           <div className="px-2 border border-gray-300  py-1 rounded ">
             <ArrowUpFromDot   className="bg-orange-700 text-white px-1 py-1 rounded border border-gray-400 cursor-pointer "/>
           </div>
           <div className="px-2 border border-gray-300  py-1 rounded ">
              <CircleUser className="text-gray-500 cursor-pointer" />
           </div>
            <div className="px-2 border border-gray-300  py-1 rounded ">
              <RectangleGoggles className="text-gray-500 cursor-pointer" />
           </div>
               
            <div className="px-2 border border-gray-300  py-1 rounded ">
              <MoreHorizontal className="text-gray-500 cursor-pointer" />
           </div>
            
            
          </div>
         <div className="flex items-center gap-3 mt-4">
  <Paperclip size={16} className="text-gray-600 cursor-pointer" />
  <button
    className="text-sm text-gray-600 hover:underline"
    onClick={onClose}
  >
    Cancel
  </button>
  <button
    className="text-sm text-white bg-black px-3 py-1 rounded-md"
    onClick={handleCreate}
  >
    Create
  </button>
</div>

        </div>
      </div>
    </div>
  );
}

export default AddIssues;
