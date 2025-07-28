import React, { useState } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "./Sidebar";
import AdminHeader from "./Header";

const Adminlayout = () => {
  const [openSideBar, setOpenSideBar] = useState(false);

  return (
    <div className="flex min-h-screen w-full">
      <AdminSidebar open={openSideBar} setOpen={setOpenSideBar}></AdminSidebar>
      <div className="flex flex-1 flex-col">
        <AdminHeader setOpen={setOpenSideBar}></AdminHeader>
        <main className="flex-1 flex flex-col bg-muted/40 p-4 md:p-6">
          <Outlet></Outlet>
        </main>
      </div>
    </div>
  );
};

export default Adminlayout;
