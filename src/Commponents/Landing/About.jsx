import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-100 via-white to-orange-50 px-6 md:px-20 py-16">
      {/* Title */}
      <h1 className="text-5xl font-extrabold text-orange-600 mb-8 text-center">
        About Recipe Finder
      </h1>

      {/* Intro Text */}
      <p className="text-gray-700 text-lg leading-relaxed max-w-4xl mx-auto text-center mb-16">
        Welcome to <span className="font-semibold text-orange-500">Recipe Finder</span>, 
        your go-to platform for exploring delicious recipes from around the world. 
        Whether you are a beginner or a professional chef, our app helps you 
        discover easy-to-follow recipes, step-by-step instructions, and 
        endless inspiration for your kitchen adventures.
      </p>

      {/* Mission */}
      <section className="mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-orange-600 mb-4">🌍 Our Mission</h2>
        <p className="text-gray-700 text-lg leading-relaxed">
          At Recipe Finder, our mission is to bring people closer together 
          through food. We aim to make global recipes accessible to everyone, 
          inspiring you to cook with creativity, confidence, and joy. 
          We believe that food is not just about taste, but about culture, 
          connection, and community.
        </p>
      </section>

      {/* What We Offer */}
      <section className="mb-16 text-center max-w-3xl mx-auto">
        <h2 className="text-3xl font-bold text-orange-600 mb-4">✨ What We Offer</h2>
        <ul className="list-disc list-inside text-gray-700 text-lg space-y-2 text-left inline-block">
          <li>Wide variety of international recipes</li>
          <li>Step-by-step cooking instructions</li>
          <li>Quick search & filtering options</li>
          <li>Beautiful and responsive user experience</li>
        </ul>
      </section>

      {/* Closing */}
      <section className="text-center">
        <h3 className="text-2xl font-semibold text-gray-800 mb-4">
          🍴 Cooking made simple, fun, and inspiring!
        </h3>
        <p className="text-gray-600 text-lg">
          Thank you for choosing 
          <span className="text-orange-500 font-semibold"> Recipe Finder</span>.  
          Let’s make every meal an adventure together!
        </p>
      </section>
    </div>
  );
};

export default About;
