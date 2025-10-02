import React, { useEffect, useState } from "react";

const TrendingRecipes = () => {
  const [trending, setTrending] = useState([]);

  // Famous recipes names (daily use / trending)
  const famousMeals = ["Biryani", "Pasta", "Pizza", "Burger", "Salad", "Soup", "Cake", "Sandwich"];

  useEffect(() => {
    const fetchTrending = async () => {
      try {
        const results = await Promise.all(
          famousMeals.map(async (meal) => {
            const res = await fetch(
              `https://www.themealdb.com/api/json/v1/1/search.php?s=${meal}`
            );
            const data = await res.json();
            return data.meals ? data.meals[0] : null; // sirf pehla match lo
          })
        );
        setTrending(results.filter((item) => item !== null));
      } catch (error) {
        console.error("Error fetching trending meals:", error);
      }
    };

    fetchTrending();
  }, []);

  return (
    <div className="w-full max-w-6xl mx-auto mt-10">
      <h2 className="text-3xl font-bold text-orange-600 mb-6 text-center">
        🔥 Trending Recipes
      </h2>

      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {trending.map((meal) => (
          <div
            key={meal.idMeal}
            className="bg-white shadow-md rounded-xl overflow-hidden hover:shadow-lg transition"
          >
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-40 object-cover"
            />
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-800">
                {meal.strMeal}
              </h3>
              <p className="text-sm text-gray-500">{meal.strArea} • {meal.strCategory}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrendingRecipes;
