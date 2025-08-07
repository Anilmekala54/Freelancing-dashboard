import React from "react";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import ConnectingTools from "./ConnectingTools";

function HeroSection() {
  return (
    <>
      <div className="flex gap-0.5">
        <div className="w-[80%] ">
          <Navbar />
          <ConnectingTools/>
        </div>
        <div className="w-[20%] ">
          <Sidebar />
        </div>
      </div>
      <div>
        
      </div>
    </>
  );
}

export default HeroSection;
