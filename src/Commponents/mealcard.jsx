import React from 'react'
import { NavLink } from 'react-router-dom'

const Mealcard = ({ detail }) => {
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3  lg:grid-cols-4 xl:grid-cols-5 gap-6 mt-6 px-4">
        {!detail || detail.length === 0 ? (
          <p className="text-red-500 font-semibold"></p>
        ) : (
          detail.map((current) => (
            <div
              key={current.idMeal}
              className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
            >
              <img
                src={current.strMealThumb}
                alt={current.strMeal}
                className="rounded-lg mb-2 w-full h-48 object-cover"
              />
              <p className="font-semibold text-gray-800">{current.strMeal}</p>
              <NavLink to={`/${current.idMeal}`}>
                <button className="mt-2 px-3 py-1 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition">
                  Recipe
                </button>
              </NavLink>
            </div>
          ))
        )}
      </div>
    </>
  )
}

export default Mealcard
