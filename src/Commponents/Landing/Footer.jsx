import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaTwitter, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-orange-500 via-orange-400 to-red-400 text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Logo / About */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            <h2 className="text-2xl font-extrabold mb-2">
              🍴 <span className="text-yellow-200">Recipe Finder</span>
            </h2>
            <p className="text-sm text-black/100 max-w-xs">
              Explore global recipes, learn cooking tips, and bring flavors to
              your kitchen with ease.
            </p>
          </div>

          {/* Quick Links */}
          <div className="flex flex-col items-center">
            <h3 className="text-lg font-semibold mb-3 text-yellow-200">
              Quick Links
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-gray-200 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/main" className="hover:text-gray-200 transition">
                  Recipes
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-gray-200 transition">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-gray-200 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Media */}
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-lg font-semibold mb-3 text-yellow-200">
              Follow Us
            </h3>
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"
              >
                <FaFacebookF />
              </a>
              <a
                href="#"
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"
              >
                <FaTwitter />
              </a>
              <a
                href="#"
                className="bg-white/20 p-2 rounded-full hover:bg-white/30 transition"
              >
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Text */}
        <div className="mt-8 text-center text-sm text-white/80">
          © {new Date().getFullYear()} Recipe Finder. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
