import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";

const Mealinfo = () => {
  const { mealid } = useParams(); // ✅ Correct param
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getInfo = async () => {
      try {
        setLoading(true);
        const res = await fetch(
          `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`
        );
        const jsondata = await res.json();

        if (jsondata.meals && jsondata.meals.length > 0) {
          setInfo(jsondata.meals[0]);
        } else {
          setInfo(null);
        }
      } catch (error) {
        console.error("Error fetching meal info:", error);
        setInfo(null);
      } finally {
        setLoading(false);
      }
    };

    if (mealid) {
      getInfo();
    }
  }, [mealid]);

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100 p-6">
      {loading ? (
        <p className="text-orange-500 text-lg font-semibold animate-pulse">
          ⏳ Loading recipe...
        </p>
      ) : !info ? (
        <p className="text-red-500 text-lg font-semibold">❌ Data not found</p>
      ) : (
        <div className="max-w-4xl w-full">
          {/* Meal Title */}
          <h1 className="text-3xl font-bold text-orange-600 mb-6 text-center">
            {info.strMeal}
          </h1>

          {/* Meal Image */}
          <div className="flex justify-center mb-6">
            <img
              src={info.strMealThumb}
              alt={info.strMeal}
              className="rounded-xl shadow-lg max-h-[400px] object-cover"
            />
          </div>

          {/* Instructions */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold text-gray-800 mb-3">
              🍽️ Instructions
            </h3>
            <p className="text-gray-700 leading-relaxed whitespace-pre-line">
              {info.strInstructions}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Mealinfo;
