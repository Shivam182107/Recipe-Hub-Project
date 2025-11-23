import { RecipeHubContext } from '@/api/RecipeHubContext';
import CategoryCard from '@/components/CategoryCard';
import RecipeCard from '@/components/RecipeCard';
import { Utensils } from 'lucide-react';
import React, { useContext, useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import { Facebook, Instagram, Twitter, Youtube } from "lucide-react";
const Home = () => {
  const navigate = useNavigate();
  const { FetchedTags, AllRecipesData } = useContext(RecipeHubContext);

  // ---------- slider refs/state ----------
  const sliderRef = useRef(null);
  const isDown = useRef(false);
  const startX = useRef(0);
  const scrollStart = useRef(0);

  // optional: small state to toggle grabbing cursor class (not required)
  const [isDragging, setIsDragging] = useState(false);

  // ---------- mouse handlers ----------
  const handleMouseDown = (e) => {
    isDown.current = true;
    setIsDragging(true);
    // pageX gives pointer location relative to viewport
    startX.current = e.pageX - sliderRef.current.offsetLeft;
    scrollStart.current = sliderRef.current.scrollLeft;
  };

  const handleMouseMove = (e) => {
    if (!isDown.current) return;
    e.preventDefault();
    const x = e.pageX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5; // multiplier = speed
    sliderRef.current.scrollLeft = scrollStart.current - walk;
  };

  const handleMouseUpOrLeave = () => {
    isDown.current = false;
    setIsDragging(false);
  };

  // ---------- touch handlers ----------
  const handleTouchStart = (e) => {
    isDown.current = true;
    setIsDragging(true);
    startX.current = e.touches[0].clientX - sliderRef.current.offsetLeft;
    scrollStart.current = sliderRef.current.scrollLeft;
  };

  const handleTouchMove = (e) => {
    if (!isDown.current) return;
    const x = e.touches[0].clientX - sliderRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.5;
    sliderRef.current.scrollLeft = scrollStart.current - walk;
  };

  const handleTouchEnd = () => {
    isDown.current = false;
    setIsDragging(false);
  };

  return (
    <>
      <div className=" h-[100%] w-[100%] ">
        <section className="min-h-screen flex items-center justify-center px-8 py-12 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-6xl w-full grid md:grid-cols-2 gap-10 items-center">

            {/* Image block */}
            <div className="h-[450px] w-full border-2 border-orange-300 rounded-xl overflow-hidden shadow-lg hover:shadow-orange-200 transition-all duration-500">
              <img
                src="/HomeImage.avif"
                loading="lazy"
                alt="Food banner"
                className="h-full w-full object-cover hover:scale-105 transition-all duration-500"
                draggable={false}
              />
            </div>

            {/* Text block */}
            <div className="space-y-6">
              <h1 className="text-5xl font-bold leading-tight">
                Discover Delicious <span className="text-orange-600">Recipes</span>
              </h1>

              <p className="text-gray-600 text-lg leading-relaxed">
                Explore a wide variety of recipes based on your available ingredients.
                Filter, search, and save your favorite dishes with ease.
              </p>

              <button
                type="button"
                className="px-6 py-3 bg-orange-600 text-white font-semibold text-lg rounded-lg shadow-md hover:bg-orange-700 hover:shadow-orange-300 transition-all duration-300"
                onClick={() => {
                  navigate("/Recipes")
                }}
              >
                Explore Recipes &gt;&gt;
              </button>
            </div>

          </div>
        </section>

        <section className="py-16 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-6 rounded-xl shadow-lg py-12">

            {/* Heading */}
            <h1 className="text-5xl font-bold text-center mb-4">
              Explore Recipe <span className="text-orange-600">Categories</span>
            </h1>
            <p className="text-center text-gray-600 text-lg max-w-2xl mx-auto">
              Discover delicious meals by category. From breakfast ideas to dinner favorites, we’ve got you covered.
            </p>

            {/* Slider / Items */}
            <div
              ref={sliderRef}
              // Mouse events
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUpOrLeave}
              onMouseLeave={handleMouseUpOrLeave}
              // Touch events
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className={`
                flex flex-nowrap
                overflow-x-hidden
                whitespace-nowrap
                mt-10
                gap-6
                pb-2
                px-4
                select-none
                ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}
              `}
            >
              {FetchedTags?.map((val) => (
                <div
                  key={val.id}
                  className="
                    min-w-[260px]
                    h-36
                    flex-shrink-0
                    rounded-xl
                    shadow-md
                    hover:shadow-lg
                    transition-all
                    duration-300
                    bg-white
                    border border-orange-100
                    overflow-hidden
                    
                  "
                >
                  <CategoryCard item={val} />
                </div>
              ))}
            </div>
          </div>
        </section>


        <section>
          <div className="flex justify-center items-center gap-3 ml-8 my-8">
            <div className="bg-orange-600 p-3 rounded-xl flex items-center justify-center shadow-md">
              <Utensils className="w-6 h-6 text-white" />
            </div>

            <h1 className="text-4xl font-bold">
              <span className="text-orange-600">All</span> Recipes
            </h1>
          </div>
          <div className='grid grid-cols-3 gap-2 justify-items-center'>

            {
              AllRecipesData?.recipes?.filter(val=>val.id<=8).map(val => (
                <div key={val.id}>
                  <RecipeCard item={val} />
                </div>
              ))
            }
          </div>
        </section>

       <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-4 gap-10">

        {/* Logo & About */}
        <div>
          <h1 className="text-3xl font-bold">
            Recipe<span className="text-orange-500">Hub</span>
          </h1>
          <p className="text-gray-400 mt-3">
            Discover mouth-watering recipes, explore categories, and cook like a pro with RecipeHub.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer transition">Home</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Categories</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Popular Recipes</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Saved Recipes</li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Support</h3>
          <ul className="space-y-2 text-gray-400">
            <li className="hover:text-orange-500 cursor-pointer transition">Help Center</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Terms & Conditions</li>
            <li className="hover:text-orange-500 cursor-pointer transition">Contact Us</li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-xl font-semibold mb-3">Follow Us</h3>
          <div className="flex items-center gap-4 mt-2">
            <Facebook className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition" />
            <Instagram className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition" />
            <Twitter className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition" />
            <Youtube className="w-5 h-5 text-gray-400 hover:text-orange-500 cursor-pointer transition" />
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-gray-800 py-4 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} RecipeHub — All Rights Reserved.
      </div>
    </footer>
      </div>

    </>
  )
}

export default Home;
