import React, { useContext, useState } from "react";
import { Link, useLocation } from "react-router";
import { AuthContext } from "../../context/AuthContext";
import { Menu, X } from "lucide-react";
import clsx from "clsx";
import "../shared/Navlink.css";

const Sidebar = () => {
  const { user } = useContext(AuthContext);
  const location = useLocation();
  const [open, setOpen] = useState(true);

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const commonLinks = [{ name: "Home", to: "/dashboard" }];
  const workerLinks = [
    { name: "Task List", to: "/dashboard/tasklist" },
    { name: "My Submissions", to: "/dashboard/mysubmissions" },
    { name: "Withdrawals", to: "/dashboard/withdrawals" },
    { name: "Worker Home", to: "/dashboard/workerhome" },
    { name: "Task Details", to: "/dashboard/taskdetails" },
  ];
  const buyerLinks = [
    { name: "Add New Tasks", to: "/dashboard/addtasks" },
    { name: "My Tasks", to: "/dashboard/mytasks" },
    { name: "Buyer Home", to: "/dashboard/buyerhome" },
    { name: "Purchase Coin", to: "/dashboard/purchase" },
    { name: "Payment History", to: "/dashboard/paymenthistory" },
    { name: "Task Review", to: "/dashboard/taskreview" },
  ];
  const adminLinks = [
    { name: "Manage Users", to: "/dashboard/manageusers" },
    { name: "Manage Task", to: "/dashboard/managetask" },
  ];

  // const paymentHistory = [
  //   { name: "Payment History", to: "/dashboard/paymenthistory" },
  // ];

  let roleLinks = [];
  if (user?.role === "worker") roleLinks = workerLinks;
  else if (user?.role === "buyer") roleLinks = buyerLinks;
  else if (user?.role === "admin") roleLinks = adminLinks;

  const links = [...commonLinks, ...roleLinks];

  return (
    <>
      {/* Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="fixed top-4 left-4 z-50 p-2 bg-gray-800 text-white rounded-md "
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* Sidebar */}
      <aside
        className={clsx(
          "shadow-lg fixed top-16 left-0 z-40 h-full w-64 p-4 transition-transform duration-300 bg-base-300",
          {
            "-translate-x-full": !open,
            "translate-x-0": open,
          },
          ""
        )}
      >
        <nav className="flex flex-col gap-2">
          {links.map((link, idx) => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={idx}
                to={link.to}
                className={clsx(
                  "block px-4 py-2 rounded-md font-medium transition-all duration-200",
                  {
                    "bg-blue-600 text-white": isActive,
                    "hover:bg-base-100": !isActive,
                  }
                )}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;
