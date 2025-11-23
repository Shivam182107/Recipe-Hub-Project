import React, { memo } from 'react'
import { Clock, Flame, Utensils, ChefHat, Star } from "lucide-react";
import { useNavigate } from 'react-router';
const RecipeCard = ({ item }) => {
  const navigate=useNavigate();
  return (
    <>
      <div className="w-[400px] bg-white rounded-3xl shadow-xl overflow-hidden">

        {/* Image + Rating Badge */}
        <div className="relative h-[210px] w-full">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />

          {/* Rating Badge */}
          <div className="absolute top-4 right-4 bg-white text-orange-600 text-sm font-semibold px-3 py-1 rounded-full flex items-center gap-1 shadow-md">
            ⭐ {item.rating}
          </div>
        </div>

        {/* Content */}
        <div className="px-6 py-5">

          {/* Title */}
          <h3 className="text-xl font-bold text-gray-900">{item.name}</h3>

          {/* Short description */}
          <p className="text-gray-500 text-sm mt-1">
            Delicious recipe you’ll love!
          </p>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-y-3 text-gray-700 text-sm mt-4">

            <div className="flex items-center gap-2">
             <Clock className="text-orange-500 w-5 h-5" />
              {item.cookTimeMinutes +item.prepTimeMinutes} min
            </div>

            <div className="flex items-center gap-2">
            <Utensils className="text-orange-500 w-5 h-5" />
              {item.servings} servings
            </div>

            <div className="flex items-center gap-2">
            <Flame className="text-orange-500 w-5 h-5" />
              {item.caloriesPerServing} cal
            </div>

            <div className="flex items-center gap-2">
              <ChefHat className="text-orange-500 w-5 h-5" />
              {item.cuisine}
            </div>
          </div>

          {/* Bottom Row: Difficulty + Button */}
          <div className="flex items-center justify-between mt-6">

            {/* Difficulty Badge */}
            <span className="text-xs font-bold bg-orange-100 text-orange-600 px-4 py-1 rounded-full">
              {item.difficulty}
            </span>

            {/* Button */}
            <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold text-sm px-6 py-2 rounded-xl shadow-md transition"
            onClick={()=>{
              navigate(`/RecipeDeatils/${item.id}`)
            
            }}
            
            >
              View Recipe
            </button>

          </div>

        </div>
      </div>

    </>
  )
}

export default memo(RecipeCard)