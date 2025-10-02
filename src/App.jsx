import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./Commponents/Landing/Navbar";
import Hero from "./Commponents/Landing/Hero";
import Features from "./Commponents/Landing/Features";
import Footer from "./Commponents/Landing/Footer";
import About from "./Commponents/Landing/About";
import Contact from "./Commponents/Landing/Contact";
import TrendingRecipes from "./Commponents/Landing/TrendingRecipes";
import Mainpage from "./Commponents/Mainpage";
import Mealinfo from "./Commponents/mealinfo";

const App = () => {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-800">
      
      <Navbar />

     
      <main className="flex-grow">
        <Routes>
          
          <Route
            path="/"
            element={
              <>
                <Hero />
                <Features />
              </>
            }
          />
          <Route path="/main" element={<Mainpage />} />
          <Route path="/:mealid" element={<Mealinfo />} />
          <Route path="/:TrendingRecipes" element={<TrendingRecipes />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </main>

       
      <Footer />
    </div>
  );
};

export default App;
