import React from "react";
import Sidebar from "../components/layout/Sidebar";
import Footer from "../components/layout/Footer";
import { Outlet } from "react-router"; 
import DashNavbar from "../components/layout/DashNavbar";
import { ToastContainer } from "react-toastify";

const DashboardLayout = () => {
  return (
    <div className="flex flex-col min-h-screen bg-base-200">
      {/* Fixed Navbar */}
      <DashNavbar />

      {/* Main Body: Sidebar + Page Content */}
      <div className="flex flex-1 overflow-hidden">
        <Sidebar />

        {/* Page Content */}
        <main className="flex-1 pt-16 overflow-y-auto p-4">
          <Outlet />
          <Footer />
        </main>
      </div>
      <ToastContainer />
    </div>
  );
};

export default DashboardLayout;
