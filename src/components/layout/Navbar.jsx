import React, { useContext, useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router"; 
import logo from "/logo.png";
import { FaMoon, FaSun, FaUserCircle } from "react-icons/fa";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { Bell } from "lucide-react";
import { AuthContext } from "../../context/AuthContext";
import useApi from "../../Api/useApi";
import "../shared/Navlink.css";
import { SuccessToast } from "../../utils/ToastShow";

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [theme, setTheme] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const notificationRef = useRef(null);
  const { getUserNotifications } = useApi();
  console.log(user);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
    logOut()
      .then(() => SuccessToast("User logged out successfully"))
      .catch((error) => console.log(error));
  };

    const toggleTheme = () => {
    setTheme(!theme);
    const html = document.documentElement;
    const currentTheme = html.getAttribute("data-theme");
    html.setAttribute(
      "data-theme",
      currentTheme === "light" ? "dark" : "light"
    );
  };

  const fetchNotifications = async () => {
    if (!user?.email) return;
    try {
      const res = await getUserNotifications(user.email);
      setNotifications(res || []);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  };

  useEffect(() => {
    if (showNotifications) {
      fetchNotifications();
    }
  }, [showNotifications]);

  // Click outside to close notifications
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = (
    <>
      {user && (
        <li>
          {user.role === "admin" && (
            <NavLink to="/dashboard/adminhome" className="hover:text-blue-500">Dashboard</NavLink>
          )}
          {user.role === "buyer" && (
            <NavLink to="/dashboard/buyerhome" className="hover:text-blue-500">Dashboard</NavLink>
          )}
          {user.role === "worker" && (
            <NavLink to="/dashboard" className="hover:text-blue-500">Dashboard</NavLink>
          )}
        </li>
      )}
      <li>
        <NavLink to="/faq" className="hover:text-blue-500">FAQ</NavLink>
      </li>
      <li>
        <NavLink to="/about" className="hover:text-blue-500">About Us</NavLink>
      </li>

    </>
  );

  return (
    <header className="bg-gradient-to-br from-amber-700/5 to-yellow-500/10 bg-base-100 shadow-md fixed top-0 left-0 right-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <img src={logo} alt="TaskHive Logo" className="h-8 sm:h-10" />
            <span className="text-xl font-bold hidden sm:block">
              Task<span className="text-amber-600">Hive</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <ul className="hidden lg:flex space-x-6 font-semibold items-center">{navLinks}</ul>

          {/* Right Side */}
          <div className="flex items-center gap-3 relative">
            {/* Theme Toggle */}
            <button onClick={toggleTheme} className=" mr-5">
              {!theme ? <FaSun size={30} /> : <FaMoon size={30} />}
            </button>

            {/* Join as Developer */}
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline"
            >
              Join as Developer
            </a>

            {/* Notification Bell */}
            {user && (
              <div className="relative" ref={notificationRef}>
                <button onClick={() => setShowNotifications((prev) => !prev)}>
                  <Bell size={24} />
                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-1 h-2 w-2 rounded-full bg-red-600" />
                  )}
                </button>

                {/* Floating Popup */}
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
                          <li key={idx} className="text-sm border-b pb-2 border-gray-200 dark:border-gray-700">
                            <div className="text-gray-700 dark:text-gray-200">{n.message}</div>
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
            )}

            {/* Auth */}
            {!user ? (
              <>
                <Link
                  to="/auth/login"
                  className="btn btn-sm btn-outline text-blue-600 hover: hover:bg-blue-500"
                >
                  Login
                </Link>
                <Link
                  to="/auth/register"
                  className="btn btn-sm  bg-blue-600 hover:bg-white hover:text-blue-600 border border-blue-600"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <div className="text-sm font-semibold text-blue-600">💰 {user?.coins || 0} coins</div>
                <div className="tooltip tooltip-left" data-tip={user.displayName}>
                  <img
                    className="h-10 w-10 rounded-full ring-2 ring-blue-400 hover:scale-105 transition-transform duration-300"
                    src={user.photoURL || "/default-avatar.png"}
                    alt="user"
                  />
                </div>
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-error "
                >
                  Logout
                </button>
              </>
            )}

            {/* Mobile Menu Toggle */}
            <button className="lg:hidden text-2xl" onClick={toggleMenu}>
              {menuOpen ? <HiX /> : <HiMenuAlt3 />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <ul className="lg:hidden px-4 pt-2 pb-4 space-y-2 bg-base-100 shadow-md border-t">
          {navLinks}
          <li>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline w-full"
            >
              Join as Developer
            </a>
          </li>
        </ul>
      )}
    </header>
  );
};

export default Navbar;
