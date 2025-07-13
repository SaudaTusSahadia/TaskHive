import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router"; 
import { AuthContext } from "../../context/AuthContext";
import {
  Menu,
  X,
  Home,
  List,
  DollarSign,
  Users,
  CreditCard,
  FileText,
  PlusCircle,
} from "lucide-react";
import clsx from "clsx";

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const toggleSidebar = () => {
    setOpen((prev) => !prev);
  };

  const roleLinks = [
    ...(user?.role === "worker"
      ? [
          { name: "My Home Page", to: "/dashboard/workerhome", icon: Home },
          { name: "Task List", to: "/dashboard/tasklist", icon: List },
          { name: "My Submissions", to: "/dashboard/mysubmissions", icon: FileText },
          { name: "Withdrawals", to: "/dashboard/withdrawals", icon: DollarSign },
          { name: "Task Details", to: "/dashboard/taskdetails", icon: FileText },
          { name: "Go to Home Page", to: "/", icon: Home },
        ]
      : user?.role === "buyer"
      ? [
          { name: "My Home Page", to: "/dashboard/buyerhome", icon: Home },
          { name: "Add New Tasks", to: "/dashboard/addtasks", icon: PlusCircle },
          { name: "My Tasks", to: "/dashboard/mytasks", icon: List },
          { name: "Purchase Coin", to: "/dashboard/purchase", icon: DollarSign },
          { name: "Payment History", to: "/dashboard/paymenthistory", icon: CreditCard },
          { name: "Task Review", to: "/dashboard/taskreview", icon: FileText },
          { name: "Go to Home Page", to: "/", icon: Home },
        ]
      : [
          { name: "Admin Home", to: "/dashboard/adminhome", icon: Home },
          { name: "Manage Users", to: "/dashboard/manageusers", icon: Users },
          { name: "Manage Task", to: "/dashboard/managetask", icon: List },
          { name: "Withdraw Requests", to: "/dashboard/withdrawrequests", icon: DollarSign },
          { name: "Go to Home Page", to: "/", icon: Home },
        ]),
  ];

  return (
    <>
      {/* Toggle Button (Visible on all screen sizes) */}
      <button
        onClick={toggleSidebar}
        className={clsx(
          "fixed top-4 left-4 z-[100] p-2 transition-all duration-200 shadow-md",
          open ? "bg-gray-800 text-white hover:bg-gray-700" : "bg-blue-600 text-white hover:bg-blue-500",
          "focus:outline-none focus:ring-2 focus:ring-blue-500"
        )}
        aria-label={open ? "Close Sidebar" : "Open Sidebar"}
        title={open ? "Close Sidebar" : "Open Sidebar"}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Overlay for Mobile View */}
      {open && (
        <div
          onClick={toggleSidebar}
          className="fixed inset-0 bg-black bg-opacity-50 z-30 transition-opacity duration-300 ease-in-out lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={clsx(
          "fixed top-0 left-0 z-40 h-full w-64 p-4 bg-gradient-to-b from-gray-800 to-gray-900 shadow-lg transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <h2 className="text-2xl font-extrabold text-white mb-6 text-center mt-20">
          Dashboard
        </h2>
        <nav className="flex flex-col gap-2">
          {roleLinks.map(({ name, to, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={name}
                to={to}
                onClick={() => window.innerWidth < 1024 && setOpen(false)} // Close on link click for mobile
                className={clsx(
                  "flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all duration-200",
                  isActive ? "bg-blue-600 text-white shadow-md" : "text-gray-200 hover:bg-gray-700 hover:text-white"
                )}
              >
                <Icon size={18} className={clsx(isActive ? "text-white" : "text-gray-400")} />
                <span>{name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;