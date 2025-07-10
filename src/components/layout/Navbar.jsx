import React, { useContext, useState } from "react";
import { Link, NavLink } from "react-router";
import logo from "/logo.jpg";
import { FaUserCircle } from "react-icons/fa";
import { BsSunFill, BsMoonStarsFill } from "react-icons/bs";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { AuthContext } from "../../context/AuthContext";
import '../shared/Navlink.css';

const Navbar = () => {
  const { user, logOut } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);
  // const navigate = useNavigate();

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const handleLogout = () => {
        logOut()
            .then(() => alert("User logged out successfully"))
            .catch((error) => console.log(error));
            
    };

  const navLinks = (
    <>
      <li>
        <NavLink to="/" className="hover:text-blue-500">Home</NavLink>
      </li>
      <li>
        <NavLink to="/browseTask" className="hover:text-blue-500">All Tasks</NavLink>
      </li>
      {user && (
        <li>
          <NavLink to="/dashboard" className="hover:text-blue-500">Dashboard</NavLink>
        </li>
      )}
      <li>
        <NavLink to="/aboutUs" className="hover:text-blue-500">About</NavLink>
      </li>
      <li>
        <NavLink to="/support" className="hover:text-blue-500">Support</NavLink>
      </li>
    </>
  );

  

  return (
    <header className="bg-base-300 shadow-md fixed top-0 left-0 right-0 z-50">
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
          <ul className="hidden lg:flex space-x-6 font-semibold items-center">
            {navLinks}
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-3">
            {/* Theme Toggle */}
            <label className="swap swap-rotate">
              <input type="checkbox" className="theme-controller" value="light" />
              <BsMoonStarsFill className="swap-on fill-current text-xl" />
              <BsSunFill className="swap-off fill-current text-xl" />
            </label>

            {/* Join as Developer */}
            <a
              href="https://github.com/your-org/taskhive-client"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-sm btn-outline"
            >
              Join as Developer
            </a>

            {/* Auth */}
            {!user ? (
              <>
                <Link to="/auth/login" className="btn btn-sm btn-outline text-blue-600 hover:text-white hover:bg-blue-500">
                  Login
                </Link>
                <Link to="/auth/register" className="btn btn-sm text-white bg-blue-600 hover:bg-white hover:text-blue-600 border border-blue-600">
                  Register
                </Link>
              </>
            ) : (
              <>
                {/* Coins */}
                <div className="text-sm font-semibold text-blue-600">
                  💰 {user?.coins || 0} coins
                </div>

                {/* Profile */}
                <div className="relative group">
                  <div className="tooltip tooltip-left" data-tip={user.displayName}>
                    <img
                      className="h-10 w-10 rounded-full ring-2 ring-blue-400 hover:scale-105 transition-transform duration-300"
                      src={user.photoURL || "/default-avatar.png"}
                      alt="user"
                    />
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="btn btn-sm btn-error text-white"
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
              href="https://github.com/your-org/taskhive-client"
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
