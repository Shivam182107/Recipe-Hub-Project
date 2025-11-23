import { RecipeHubContext } from '@/api/RecipeHubContext';
import React, { useContext } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Clock, Flame, Utensils, ChefHat } from "lucide-react";

const RecipeDetails = () => {
  const { id } = useParams();
  const { AllRecipesData } = useContext(RecipeHubContext);
  const RecipeDetailItem = AllRecipesData?.recipes.find(val => val.id == id);
  const navigate = useNavigate();

  return (
    <>
      <div className="min-h-screen w-[90%] border-black mx-auto mt-12 flex flex-col gap-10 pb-16 p-8 shadow-lg">

        {/* ---------- TOP SECTION ---------- */}
        <div className="flex flex-col lg:flex-row items-center gap-10 ">

          {/* IMAGE */}
          <div className="h-[400px] w-full lg:w-[50%]  ml-16 relative rounded-xl overflow-hidden shadow-lg">
            <img
              src={RecipeDetailItem.image}
              alt="Recipe Details"
              loading="lazy"
              className="h-full w-full hover:scale-105 transition-transform duration-200 object-cover rounded-xl "
            />
            <div className="absolute top-4 right-4 bg-white text-orange-600 text-sm font-semibold px-3 py-1 rounded-full shadow-md">
              ⭐ {RecipeDetailItem.rating}
            </div>
          </div>

          {/* DETAILS */}
          <div className="w-full lg:w-[50%] ">
            <h3 className="text-4xl font-bold text-gray-900">
              {RecipeDetailItem.name}
            </h3>

            <p className="text-gray-500 mt-1">
              A delicious recipe you'll definitely love!
            </p>

            {/* INFO GRID */}
            <div className="grid grid-cols-2 gap-y-3 text-gray-700 text-sm mt-4">

              <div className="flex items-center gap-2">
                <Clock className="text-orange-500 w-5 h-5" />
                {RecipeDetailItem.prepTimeMinutes + RecipeDetailItem.cookTimeMinutes} min
              </div>

              <div className="flex items-center gap-2">
                <Utensils className="text-orange-500 w-5 h-5" />
                {RecipeDetailItem.servings} servings
              </div>

              <div className="flex items-center gap-2">
                <Flame className="text-orange-500 w-5 h-5" />
                {RecipeDetailItem.caloriesPerServing} cal
              </div>

              <div className="flex items-center gap-2">
                <ChefHat className="text-orange-500 w-5 h-5" />
                {RecipeDetailItem.cuisine}
              </div>

            </div>

            {/* DIFFICULTY */}
            <span className="inline-block mt-5 text-base font-bold bg-orange-500 text-white px-8 py-2 rounded-full shadow-md">
              {RecipeDetailItem.difficulty}
            </span>
          </div>

        </div>

        {/* ---------- INGREDIENTS SECTION ---------- */}
        <section className=" px-8">

          <h2 className="text-3xl font-bold text-orange-700 mb-6 flex items-center gap-2">
            Ingredients
            <Utensils className="w-6 h-6 text-orange-600 ml-2" />
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {RecipeDetailItem.ingredients.map((ing, index) => (
              <div key={index} className="bg-orange-50 p-3 rounded-lg">
                {ing}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- STEPS / INSTRUCTIONS ---------- */}
        <section className=" px-8 mt-6">
          <h2 className="text-3xl font-bold text-orange-700 mb-6 flex items-center gap-2">
            Instructions <span>📜</span>
          </h2>

          <div className="relative pl-12">

            {/* Vertical Line */}
            <div className="absolute top-0 left-16 w-1 h-full bg-orange-400 rounded-full"></div>

            {RecipeDetailItem.instructions.map((step, index) => (
              <div key={index} className="relative mb-6">

                {/* Number Circle */}
                <div
                  className="
            absolute 
            left-0 
            top-1/2 
            -translate-y-1/2  
            w-8 h-8
            rounded-full
            bg-orange-500
            text-white
            flex items-center justify-center
            font-bold
            shadow-sm
            z-10
          "
                >
                  {index + 1}
                </div>

                {/* Step Box */}
                <div
                  className="
            ml-10 
            bg-orange-50 
            px-5 
            py-4 
            rounded-lg 
            shadow-sm 
            border border-orange-100 
            text-gray-700
          "
                >
                  {step}
                </div>
              </div>
            ))}

          </div>
        </section>


        <section className="">
          <div className="w-full flex">

            <button
              type="submit"
              className='py-4 px-40 self-center mx-auto font-bold border border-orange-600 text-orange-600 hover:bg-orange-600 hover:text-white hover:scale-105 transition-transform duration-200'
              onClick={() => navigate("/")}
            >
              Back
            </button>
          </div>
        </section>
      </div>
    </>
  );
}

export default RecipeDetails;
