// src/components/Navbar.jsx
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const menuItems = ["Home", "About", "Contact"];

  return (
    <nav className="bg-blue-600 text-white shadow sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-xl font-bold">Where Is My Train 🚆</div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-6">
          {menuItems.map((item) => (
            <li
              key={item}
              className="hover:text-gray-200 cursor-pointer transition-colors"
            >
              {item}
            </li>
          ))}
        </ul>

        {/* Hamburger Icon */}
        <div className="md:hidden flex items-center">
          <button onClick={() => setOpen(!open)} className="focus:outline-none">
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-blue-700 px-4 py-2 flex flex-col gap-2">
          {menuItems.map((item) => (
            <li
              key={item}
              className="hover:text-gray-200 cursor-pointer transition-colors"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}
