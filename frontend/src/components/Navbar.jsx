import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    navigate("/login");
  };

  return (
    <nav className="flex items-center justify-between py-4 px-6 bg-white shadow-md sticky top-0 z-50">
      {/* Logo */}
      <div
        className="cursor-pointer text-2xl font-bold text-blue-700 hover:text-blue-900"
        onClick={() => navigate("/")}
      >
        BookHub
      </div>

      {/* Menu Links */}
      <ul className="flex gap-4 items-center">
        <li>
          <NavLink
            to="/"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive ? "bg-blue-600 text-white shadow" : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/books"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive ? "bg-blue-600 text-white shadow" : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            Books
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/about"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive ? "bg-blue-600 text-white shadow" : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            About
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/contact"
            className={({ isActive }) =>
              `px-3 py-2 rounded-lg font-medium transition-colors ${
                isActive ? "bg-blue-600 text-white shadow" : "text-gray-700 hover:bg-blue-100"
              }`
            }
          >
            Contact
          </NavLink>
        </li>

        {/* Conditional buttons */}
        {!isLoggedIn ? (
          <li>
            <NavLink
              to="/login"
              className="px-3 py-2 rounded-lg bg-blue-600 text-white font-medium hover:bg-blue-700 transition-colors"
            >
              Login
            </NavLink>
          </li>
        ) : (
          <>
            <li>
              <button
                onClick={() => navigate("/profile")}
                className="px-3 py-2 rounded-lg bg-green-600 text-white font-medium hover:bg-green-700 transition-colors"
              >
                Profile
              </button>
            </li>
            <li>
              <button
                onClick={handleLogout}
                className="px-3 py-2 rounded-lg bg-red-600 text-white font-medium hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </li>
          </>
        )}
      </ul>
    </nav>
  );
}

export default Navbar;
