import React from "react";
import { NavLink } from "react-router-dom";  // ✅ FIX

const Nav = () => {
  return (
    <div className="bg-amber-700 text-white px-6 py-4 flex gap-6 text-lg position-fixed top-0 left-0 w-full z-10">
      
      <NavLink
        to="/about"
        className={({ isActive }) =>
          isActive ? "text-yellow-300" : "text-white"
        }
      >
        About
      </NavLink>

      <NavLink
        to="/"
        className={({ isActive }) =>
          isActive ? "text-red-500 font-bold" : ""
        }
      >
        Home
      </NavLink>

    </div>
  );
};

export default Nav;