import React, { useContext } from "react";
import { LucideBell, LucideCoins } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import logo from "/logo.png";

const DashNavbar = () => {
  const { user } = useContext(AuthContext);

  return (
    <nav className="w-full bg-gradient-to-r from-gray-800 to-gray-900 shadow-lg py-3 fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <div className="flex items-center gap-3 pl-8 lg:pl-0"> 
          <img
            src={logo}
            alt="TaskHive Logo"
            className="w-12 h-12 rounded-full border-2 border-blue-500 transform hover:scale-105 transition-transform duration-200 ml-2"
          />
          <h1 className="text-2xl font-extrabold text-white tracking-tight hidden md:block">
            Task<span className="text-amber-500">Hive</span>
          </h1>
        </div>

        {/* User Info Section */}
        <div className="flex items-center gap-6 text-sm">
          {/* Coins */}
          <div className="flex items-center gap-2 bg-gray-700/50 px-3 py-1 rounded-full">
            <LucideCoins className="w-5 h-5 text-yellow-400" />
            <span className="font-medium text-white">
              {user?.coins || 0} Coins
            </span>
          </div>

          {/* Profile Info */}
          <div className="flex items-center gap-3 group">
            <img
              src={user?.photoURL || "https://i.ibb.co/album/user.png"}
              alt="User Profile"
              className="w-10 h-10 rounded-full border-2 border-gray-600 group-hover:border-blue-500 transition-colors duration-200"
            />
            <div className="text-right hidden sm:block">
              <p className="font-semibold text-white group-hover:text-blue-400 transition-colors duration-200">
                {user?.displayName || "User"}
              </p>
              <p className="text-gray-400 text-xs capitalize">
                {user?.role || "Role"}
              </p>
            </div>
          </div>

          {/* Notification */}
          <div className="relative group">
            <LucideBell className="w-6 h-6 text-gray-300 cursor-pointer group-hover:text-blue-400 transition duration-200" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashNavbar;
