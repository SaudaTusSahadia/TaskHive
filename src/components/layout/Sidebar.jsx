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
import { FaPen } from "react-icons/fa";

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
          { name: "My Home Page", to: "/dashboard", icon: Home },
          { name: "Task List", to: "/dashboard/tasklist", icon: List },
          { name: "My Submissions", to: "/dashboard/mysubmissions", icon: FileText },
          { name: "Withdrawals", to: "/dashboard/withdrawals", icon: DollarSign },
          { name: "UpdateProfile", to: "/dashboard/updateProfile", icon: FaPen },
          // { name: "Go to Home Page", to: "/", icon: Home },
        ]
      : user?.role === "buyer"
      ? [
          { name: "My Home Page", to: "/dashboard/buyerhome", icon: Home },
          { name: "Add New Tasks", to: "/dashboard/addtasks", icon: PlusCircle },
          { name: "My Tasks", to: "/dashboard/mytasks", icon: List },
          { name: "Purchase Coin", to: "/dashboard/purchase", icon: DollarSign },
          { name: "Payment History", to: "/dashboard/paymenthistory", icon: CreditCard },
            { name: "UpdateProfile", to: "/dashboard/updateProfile", icon: FaPen },
          // { name: "Go to Home Page", to: "/", icon: Home },
        ]
      : [
          { name: "Admin Home", to: "/dashboard/adminhome", icon: Home },
          { name: "Manage Users", to: "/dashboard/manageusers", icon: Users },
          { name: "Manage Task", to: "/dashboard/managetask", icon: List },
          { name: "UpdateProfile", to: "/dashboard/updateProfile", icon: FaPen },
          // { name: "Withdraw Requests", to: "/dashboard/withdrawrequests", icon: DollarSign },
          // { name: "Go to Home Page", to: "/", icon: Home },
        ]),
  ];

  return (
    <div>
      {/* Toggle Button (Visible on all screen sizes) */}
      <button
        onClick={toggleSidebar}
        className='fixed top-4 left-4 z-[100] p-2 font-extrabold'
        aria-label={open ? "Close Sidebar" : "Open Sidebar"}
        title={open ? "Close Sidebar" : "Open Sidebar"}
      >
        {open ? <X size={25} /> : <Menu size={25} />}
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
          "fixed top-0 left-0 z-40 h-full w-64 p-4 bg-gradient-to-b from-base-300 to-base-100 shadow-lg transition-transform duration-300 ease-in-out",
          open ? "translate-x-0" : "-translate-x-full"
        )}
      >
        <h2 className="text-3xl font-extrabold  mb-6 text-center mt-20">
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
                  isActive ? "bg-sky-500  shadow-md" : " hover:bg-gray-700 hover:"
                )}
              >
                <Icon size={18} className={clsx(isActive ? "" : "")} />
                <span>{name}</span>
              </Link>
            );
          })}
        </nav>
      </aside>
    </div>
  );
};

export default Sidebar;