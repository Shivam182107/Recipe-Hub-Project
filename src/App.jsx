import { Activity, lazy, Suspense, useState } from 'react'
import './App.css'
import { Route, Routes, useLocation } from 'react-router'

import { useQuery } from '@tanstack/react-query';
import { FetchAllRecipes, getAllTags } from '@/api/RecipeApi'
import { RecipeHubContext } from './api/RecipeHubContext';



const Navbar = lazy(() => import('./Components/Navbar'));
const Home = lazy(() => import('./Pages/Home'));
const AllRecipes = lazy(() => import('./Pages/AllRecipes'))
const Categories = lazy(() => import('./Pages/Categories'));
const Favorites = lazy(() => import('./Pages/Favorites'))
const Login = lazy(() => import('./Pages/Login'));
const SignUp = lazy(() => import('./Pages/SignUp'))
const RecipeByTag=lazy(()=>import('./Pages/RecipeByTag'))
const RecipeDetails=lazy(()=>import('./Pages/RecipeDetails'))
function App() {
  const location = useLocation()
  const { data: AllRecipesData, isLoading, isError, error } = useQuery({
      queryKey: ["AllRecipes"],
      queryFn: FetchAllRecipes,
      staleTime: Infinity
    })

  // Get All Teh tags for The Categoru card 
  const{data:FetchedTags,isLoading:tagLoading,isError:tagIsError,error:tagError}=useQuery({
    queryKey:["tags"],
    queryFn:getAllTags,
     staleTime: Infinity
  })
  // console.log(FetchedTags)
  
  return (
    <>
      <RecipeHubContext.Provider value={{
        AllRecipesData:AllRecipesData,
        FetchedTags:FetchedTags
      }}>

        <Suspense fallback={<h1 className='text-4xl'>Loading......</h1>}>
          <Navbar />
          <Routes>
            <Route path='/' element={<Home />}></Route>
            <Route path='/Recipes' element={
              <Activity mode={location.pathname == "/Recipes" ? 'visible' : "hidden"}>
                <AllRecipes />
              </Activity>
            }></Route>
            <Route path='/Categories' element={<Categories />}></Route>
            <Route path='/Login' element={<Login />}></Route>
            <Route path='/SignUp' element={<SignUp />}></Route>
            <Route path='/RecipeByTag/:Tag?' element={<RecipeByTag/>}></Route>
            <Route path='/RecipeDeatils/:id' element={<RecipeDetails/>}></Route>
          </Routes>
        </Suspense>

      </RecipeHubContext.Provider>
    </>
  )
}

export default App
