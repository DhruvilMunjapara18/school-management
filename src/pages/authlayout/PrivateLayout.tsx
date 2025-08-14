import React, { useState } from "react";
import Sidebar from "../../components/layout/Sidebar";
import Header from "../../components/layout/Header";
import { Outlet } from "react-router-dom";

const PrivateLayout: React.FC = () => {
  const [sidebarOpen, setSideBarOpen] = useState<boolean>(true);
  return (
    <>
      <div className="flex  h-screen ">
        <Sidebar sidebarOpen={sidebarOpen} />
        <div className="w-full flex flex-col overflow-auto">
          <Header toggleicon={() => setSideBarOpen(!sidebarOpen)} />
          <main className=" flex-1 overflow-y-auto  bg-[#F9F9FC] ">
            <Outlet /> 
          </main>
        </div>
      </div>
    </>
  );
};

export default PrivateLayout;
