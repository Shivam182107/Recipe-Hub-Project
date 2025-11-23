
import React, { Activity, lazy, Suspense, useContext, useMemo, useReducer } from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Utensils } from 'lucide-react'
import { useLocation } from 'react-router'
import {RecipeHubContext} from '@/api/RecipeHubContext'

const RecipeCard = lazy(() => import('@/components/RecipeCard'))



const AllRecipes = () => {
  
  const {AllRecipesData}=useContext(RecipeHubContext)
  console.log(AllRecipesData?.recipes[1])  

  const [FilterData, FilterDispatch] = useReducer(HandelFilterFeature, { ClickedBtn: "", Category: "default" })
  function HandelFilterFeature(state, action) {
    switch (action.category) {
      case "Difficulty": return { ...state, ClickedBtn: action.type };
      case "SortBy": return { ...state, Category: action.type };
      default: return state;
    }
  }
  const GetSortedByValue = (Recipe, Sortby) => {
    switch (Sortby) {
      case "prep time(Fastest)": return Recipe.prepTimeMinutes;
      case "cook time(shortest)": return Recipe.cookTimeMinutes;
      case "Highest ratings": return -Recipe.rating;
      case "Most Servings": return -Recipe.servings;
      default: return Recipe.id;
    }
  }
  const Sorted = useMemo(() => {
    if (!AllRecipesData?.recipes.length) return {};
    let sortedArray = [...AllRecipesData?.recipes].sort((a, b) => {
      return (GetSortedByValue(a, FilterData.Category) - GetSortedByValue(b, FilterData.Category))
    })
    const SortIdxs = {}
    sortedArray.forEach((val, idx) => {
      SortIdxs[val.id] = idx;
    })
    return SortIdxs;
  }, [AllRecipesData?.recipes, FilterData.Category])

  const loaction=useLocation();
  return (
    <>
      <div className="flex items-center gap-3 ml-8 my-8">
        <div className="bg-orange-600 p-3 rounded-xl flex items-center justify-center shadow-md">
          <Utensils className="w-6 h-6 text-white" />
        </div>

        <h1 className="text-4xl font-bold">
          <span className="text-orange-600">All</span> Recipes
        </h1>
      </div>

      {/* Filter Section  */}
      <div className=" flex flex-row justify-between  px-9 mb-4">
        <div className=' flex flex-row gap-4'>

          <button
            onClick={() => FilterDispatch({ category: "Difficulty", type: "All" })}
            className={`px-4 py-2 hover:bg-orange-200 rounded ${FilterData.ClickedBtn === "All" ? "bg-orange-500 text-white" : "bg-gray-100"}`}
          >
            All
          </button>
          <button
            onClick={() => FilterDispatch({ category: "Difficulty", type: "Easy" })}
            className={`px-3 py-1 hover:bg-orange-200 rounded ${FilterData.ClickedBtn === "Easy" ? "bg-orange-500 text-white" : "bg-gray-100"}`}
          >
            Easy
          </button>
          <button
            onClick={() => FilterDispatch({ category: "Difficulty", type: "Medium" })}
            className={`px-3 py-1 hover:bg-orange-200 rounded ${FilterData.ClickedBtn === "Medium" ? "bg-orange-500 text-white" : "bg-gray-100"}`}
          >
            Medium
          </button>
          <button
            onClick={() => FilterDispatch({ category: "Difficulty", type: "Hard" })}
            className={`px-3 py-1 r hover:bg-orange-200 rounded ${FilterData.ClickedBtn === "Hard" ? "bg-orange-500 text-white" : "bg-gray-100" }`}
          >
            Hard
          </button>
        </div>

        <div>
          <Select
            onValueChange={(val) => FilterDispatch({ category: "SortBy", type: val })}
            value={FilterData.Category}
          >
            <SelectTrigger className="w-[200px] bg-white border-2 border-orange-200 text-gray-800 hover:border-orange-400 focus:ring-2 focus:ring-orange-300 transition-all duration-200 rounded-lg">
              <SelectValue placeholder="Sort by..." />
            </SelectTrigger>
            <SelectContent className="bg-white border-2 border-orange-100 shadow-xl rounded-lg">
              <SelectGroup>
                <SelectItem
                  value="default"
                  className="text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus:bg-orange-100 focus:text-orange-700 cursor-pointer transition-colors duration-150 rounded-md"
                >
                  Default
                </SelectItem>
                <SelectItem
                  value="prep time(Fastest)"
                  className="text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus:bg-orange-100 focus:text-orange-700 cursor-pointer transition-colors duration-150 rounded-md"
                >
                  ⚡ Prep Time (Fastest)
                </SelectItem>
                <SelectItem
                  value="cook time(shortest)"
                  className="text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus:bg-orange-100 focus:text-orange-700 cursor-pointer transition-colors duration-150 rounded-md"
                >
                  🔥 Cook Time (Shortest)
                </SelectItem>
                <SelectItem
                  value="Highest ratings"
                  className="text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus:bg-orange-100 focus:text-orange-700 cursor-pointer transition-colors duration-150 rounded-md"
                >
                  ⭐ Highest Ratings
                </SelectItem>
                <SelectItem
                  value="Most Servings"
                  className="text-gray-700 hover:bg-orange-50 hover:text-orange-600 focus:bg-orange-100 focus:text-orange-700 cursor-pointer transition-colors duration-150 rounded-md"
                >
                  🍽️ Most Servings
                </SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

      </div>
      {/* grid sm:grid-cols-2 lg:grid-cols-3 gap-8 */}
      <Suspense fallback={<h1>Loading......</h1>}>
        <div className='grid grid-cols-3 gap-2 justify-items-center px-4'>
          {
            AllRecipesData?.recipes.map((val) => {
              const shouldShow = FilterData.ClickedBtn == '' ||
                FilterData.ClickedBtn == "All" ||
                val.difficulty == FilterData.ClickedBtn ||
                FilterData.ClickedBtn == "default";
              return (
                <div
                  key={val.id}
                  style={{
                    display: shouldShow ? "block" : "none",
                    order: Sorted[val.id] || 0
                  }}
                >
                  <Activity mode={location.pathname=="/Recipes"?'visible':"hidden"}>
                  <RecipeCard item={val} />
                  </Activity>
                </div>
              )
            })
          }
        </div>
      </Suspense>
    </>
  )
}

export default AllRecipes