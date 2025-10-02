import React from "react";
import { Link } from "react-router-dom";
import { FaUtensils } from "react-icons/fa";

const Hero = () => {
  return (
    <header className="relative flex flex-col justify-center items-center text-center min-h-[75vh] px-6 py-20 bg-gradient-to-r from-orange-400 via-orange-300 to-yellow-200 text-white overflow-hidden">
      
      {/* Decorative Background Circles */}
      <div className="absolute top-10 left-10 w-56 h-56 bg-white/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-72 h-72 bg-orange-200/30 rounded-full blur-2xl"></div>

      {/* Content */}
      <div className="relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-md leading-tight">
           <span className="text-orange-700"> 🍲 Discover Delicious Recipes</span>
        </h1>
     <p className="max-w-2xl mx-auto text-lg md:text-xl mb-10 text-gray-800 font-medium">
  Explore recipes from around the globe.  
  Easy steps, tasty meals, and endless kitchen inspiration!
</p>

        {/* Get Started Button */}
        <Link
          to="/main"
          className="inline-flex items-center gap-2 px-8 py-4 bg-white text-orange-600 font-bold text-lg rounded-full shadow-lg hover:bg-gray-100 transition transform hover:scale-105"
        >
          <FaUtensils className="text-xl" />
          Get Started
        </Link>
      </div>
    </header>
  );
};

export default Hero;
