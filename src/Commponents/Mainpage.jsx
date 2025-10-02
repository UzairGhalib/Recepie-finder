 import React, { useState, useEffect } from "react";
import Mealcard from "./mealcard";

const Mainpage = () => {
  const [data, setData] = useState(null);
  const [search, setSearch] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Fetch recipes (for both default + search)
  const fetchMeals = async (query) => {
    try {
      setLoading(true);
      setErrorMsg("");

      const res = await fetch(
        `https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`
      );
      const result = await res.json();

      if (result.meals) {
        // ✅ Agar default ho (query empty) to sirf pehli 50 results lo
        const limitedMeals = query === "" ? result.meals.slice(0, 50) : result.meals;
        setData(limitedMeals);
      } else {
        setData(null);
        setErrorMsg("❌ Dish not found. Try another name.");
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      setData(null);
      setErrorMsg("⚠️ Something went wrong, please try again.");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Default load (sabhi recipes me se pehli 50)
  useEffect(() => {
    fetchMeals(""); 
  }, []);

  const handleInput = (event) => {
    setSearch(event.target.value);
  };

  const myFunc = () => {
    if (!search.trim()) {
      setErrorMsg("⚠️ Please enter a dish name to search.");
      setData(null);
      return;
    }
    fetchMeals(search);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      myFunc();
    }
  };

  return (
    <div className="flex flex-col items-center min-h-screen bg-gray-50 px-4">
      {/* Heading */}
      <h1 className="text-4xl font-extrabold text-orange-600 mt-10 mb-6 text-center">
        🍲 Recipe Finder
      </h1>
      <p className="text-gray-600 mb-6 text-center max-w-lg">
        Search for your favorite dishes and explore delicious recipes from around
        the world.
      </p>

      {/* Search Bar */}
      <div
        id="searchBar"
        className="flex flex-col sm:flex-row items-center gap-3 mb-6 w-full max-w-xl"
      >
        <input
          onChange={handleInput}
          onKeyDown={handleKeyDown}
          type="text"
          value={search}
          placeholder="Enter a dish name..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
        />
        <button
          onClick={myFunc}
          disabled={loading}
          className={`px-6 py-2 text-white font-semibold rounded-lg transition w-full sm:w-auto 
            ${loading ? "bg-orange-300 cursor-not-allowed" : "bg-orange-500 hover:bg-orange-600"}
          `}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      {/* Error Message */}
      {errorMsg && (
        <p className="text-red-500 font-semibold mb-6 text-center">{errorMsg}</p>
      )}

      {/* Loading Spinner */}
      {loading && (
        <div className="flex justify-center items-center mb-6">
          <div className="w-10 h-10 border-4 border-orange-400 border-t-transparent rounded-full animate-spin"></div>
        </div>
      )}

      {/* Meals List */}
      {!loading && <Mealcard detail={data} />}
    </div>
  );
};

export default Mainpage;
