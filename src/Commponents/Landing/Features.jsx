import React from "react";
import { FaGlobe, FaBookOpen, FaSearch, FaUtensils, FaLeaf, FaHeart } from "react-icons/fa";

const Features = () => {
  return (
    <section className="py-20 px-6 md:px-16 bg-gradient-to-b from-orange-50 via-white to-orange-100 flex flex-col items-center">
      {/* Heading */}
      <h2 className="text-4xl font-extrabold text-gray-800 mb-14 text-center">
        Why Choose <span className="text-orange-600">Recipe Finder?</span>
      </h2>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-7xl w-full">
        
        {/* Card 1 */}
        <div className="bg-gradient-to-tr from-orange-100 to-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300 text-center">
          <FaGlobe className="text-5xl text-orange-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">
            Global Recipes
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Explore dishes from every culture, with flavors that connect the world to your kitchen.
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-gradient-to-tr from-pink-100 to-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300 text-center">
          <FaBookOpen className="text-5xl text-orange-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">
            Easy Instructions
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Step-by-step instructions that make cooking fun, simple, and stress-free.
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-gradient-to-tr from-green-100 to-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300 text-center">
          <FaSearch className="text-5xl text-orange-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">
            Smart Search
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Find exactly what you crave with our lightning-fast and accurate search feature.
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-gradient-to-tr from-blue-100 to-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300 text-center">
          <FaUtensils className="text-5xl text-orange-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">
            Variety of Cuisines
          </h3>
          <p className="text-gray-600 leading-relaxed">
            From street food to gourmet, enjoy thousands of dishes to try at home.
          </p>
        </div>

        {/* Card 5 */}
        <div className="bg-gradient-to-tr from-purple-100 to-white p-8 rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition transform duration-300 text-center">
          <FaLeaf className="text-5xl text-orange-600 mx-auto mb-4" />
          <h3 className="text-2xl font-semibold text-orange-600 mb-3">
            Healthy Options
          </h3>
          <p className="text-gray-600 leading-relaxed">
            Discover recipes that fit your lifestyle, from vegan to low-calorie meals.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Features;
