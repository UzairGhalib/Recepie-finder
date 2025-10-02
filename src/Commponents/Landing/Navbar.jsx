import React, { useState } from "react";
import { Link } from "react-router-dom";

import { FaBars, FaTimes } from "react-icons/fa";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-gradient-to-r from-orange-500 via-orange-400 to-red-400 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-4 flex justify-between items-center">
        
        {/* Logo / Title */}
        <div className="flex items-center gap-2">
          <span className="text-3xl">🍴</span>
          <span className="text-2xl md:text-3xl font-extrabold tracking-wider drop-shadow-md">
            <span className="text-white">Recipe</span>
            <span className="text-yellow-200">Finder</span>
          </span>
        </div>

        {/* Desktop Links */}
        <ul className="hidden md:flex space-x-8 font-medium text-lg">
          <li>
            <Link to="/" className="hover:text-yellow-200 transition">Home</Link>
          </li>
          <li>
            <Link to="/main" className="hover:text-yellow-200 transition">Recipes</Link>
          </li>
          <li>
            <Link to="/about" className="hover:text-yellow-200 transition">About</Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-yellow-200 transition">Contact</Link>
          </li>
        </ul>

        {/* Mobile Toggle Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-gradient-to-b from-orange-500 to-red-400 px-6 py-6 space-y-4 text-lg font-medium">
          <Link onClick={() => setIsOpen(false)} to="/LandingPage.jsx" className="block hover:text-yellow-200">
            Home
          </Link>
          <Link onClick={() => setIsOpen(false)} to="/main" className="block hover:text-yellow-200">
            Recipes
          </Link>
          <Link onClick={() => setIsOpen(false)} to="/about" className="block hover:text-yellow-200">
            About
          </Link>
          <Link onClick={() => setIsOpen(false)} to="/contact" className="block hover:text-yellow-200">
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
