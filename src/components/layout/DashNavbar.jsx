import React, { useContext, useEffect, useRef, useState } from "react";
import { LucideBell, LucideCoins } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import logo from "/logo.png";
import { Link } from "react-router";
import useApi from "../../Api/useApi";
import { BsMoonStarsFill, BsSunFill } from "react-icons/bs";
import { FaMoon, FaSun } from "react-icons/fa";

const DashNavbar = () => {
  const { user } = useContext(AuthContext);
  const { getUserNotifications } = useApi();
  const [theme, setTheme] = useState(true);

  const [notifications, setNotifications] = useState([]);
  const [showNotifications, setShowNotifications] = useState(false);
  const popupRef = useRef(null);
  const toggleTheme = () => {
    setTheme(!theme);
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    html.setAttribute(
      "data-theme",
      currentTheme === "light" ? "dark" : "light"
    );
  };

  // Fetch notifications
  useEffect(() => {
    if (user?.email) {
      getUserNotifications(user.email).then((data) => {
        const sorted = [...data].sort(
          (a, b) => new Date(b.time) - new Date(a.time)
        );
        setNotifications(sorted);
      });
    }
  }, [user?.email, showNotifications]);

  // Close popup when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (popupRef.current && !popupRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    if (showNotifications) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showNotifications]);

  return (
    <nav className="w-full bg-gradient-to-br from-amber-700/5 to-yellow-500/10 bg-base-100  shadow-lg py-3 fixed top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3 pl-8 lg:pl-0">
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="TaskHive Logo" className="h-8 sm:h-10" />
            <span className="text-xl font-bold hidden sm:block">
              Task<span className="text-amber-600">Hive</span>
            </span>
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6 text-sm relative">
          {/* Theme Toggle */}
          <button onClick={toggleTheme} className=" mr-5">
            {!theme ? <FaSun size={30} /> : <FaMoon size={30} />}
          </button>
          {/* Coins */}
          <div className="flex items-center gap-2  px-3 py-1 rounded-full">
            <LucideCoins className="w-5 h-5 text-yellow-500" />
            <span className="font-medium ">{user?.coins || 0} Coins</span>
          </div>

          {/* Profile */}
          <div className="flex items-center gap-3 group">
            <img
              src={user?.photoURL || "https://i.ibb.co/album/user.png"}
              alt="User"
              className="w-10 h-10 rounded-full border-2 border-gray-600 group-hover:border-blue-500 transition-colors duration-200"
            />
            <div className="text-right hidden sm:block">
              <p className="font-semibold  group-hover:text-blue-400">
                {user?.name || "User"}
              </p>
              <p className="text-primary text-xs capitalize">
                {user?.role || "Role"}
              </p>
            </div>
          </div>

          {/* Notification Bell */}
          <div className="relative" ref={popupRef}>
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative"
            >
              <LucideBell className="w-6 h-6 text-primary hover:text-blue-400 transition" />
              {notifications.length > 0 && (
                <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
              )}
            </button>

            {/* ⬇️ Notification Pop-up — YOUR PROVIDED CODE */}
            {showNotifications && (
              <div className="absolute top-10 right-0 w-80 max-h-96 overflow-y-auto bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-700 shadow-lg rounded-lg z-50 p-4">
                <h3 className="text-md font-semibold text-gray-900 dark:text-gray-100 mb-2">
                  Notifications
                </h3>
                {notifications.length === 0 ? (
                  <p className="text-sm text-gray-500">No notifications</p>
                ) : (
                  <ul className="space-y-3">
                    {notifications.map((n, idx) => (
                      <li
                        key={idx}
                        className="text-sm border-b pb-2 border-gray-200 dark:border-gray-700"
                      >
                        <div className="text-gray-700 dark:text-gray-200">
                          {n.message}
                        </div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(n.time).toLocaleString()}
                        </div>
                        <Link
                          to={n.actionRoute}
                          className="text-xs text-blue-500 underline"
                          onClick={() => setShowNotifications(false)}
                        >
                          View
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default DashNavbar;
