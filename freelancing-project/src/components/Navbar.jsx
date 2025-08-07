import React from "react";
import { Flower2,ChevronRight,Star,ChevronDown,ChevronUp,MoreHorizontal } from "lucide-react";

function Navbar() {
  return (
    <div className="sticky top-0 flex justify-between items-center bg-neutral-100 px-10 py-2 shadow-sm w-full text-neutral-700 overflow-hidden rounded-tl-[1px] rounded-tr-[1px] z-50">
     
      <div className="flex items-center gap-2 min-w-0">
        <Flower2 className="bg-amber-200 text-amber-800 p-1 w-6 h-6 rounded-md shrink-0" />
        <p className="font-semibold text-sm truncate">Student test</p>
        <ChevronRight className="w-4 h-4 shrink-0" />
        <p className="font-semibold text-sm truncate">STU-3</p>
        <p className="font-semibold text-sm"><MoreHorizontal  /></p>
        <Star className="w-4 h-4 shrink-0" />
      </div>

     
      <div className="flex items-center gap-6 shrink-0">
      
        <div className="flex items-center gap-1 text-sm font-semibold">
          <p>4 / 4</p>
          <ChevronDown className="w-4 h-4 bg-white border-neutral-400 border rounded-sm p-0.5" />
          <ChevronUp className="w-4 h-4 bg-white border border-neutral-500  rounded-sm p-0.5" />
        </div>

        
     
      </div>
    </div>
  );
}

export default Navbar;
