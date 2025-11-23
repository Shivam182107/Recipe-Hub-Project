import React, { useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

const Navbar = () => {
  const navigate = useNavigate();
  const [resetKey, setresetKey] = useState(0)

  return (
    <>
      <div className='bg-slate-900 w-full h-16 top-0 shadow-lg sticky z-50'>
        <div className='max-w-7xl mx-auto h-full px-6 flex items-center justify-between'>
          <nav className='flex items-center space-x-8 w-full'>
            {/* Logo/Brand */}
            <h1 className='text-2xl font-bold text-white tracking-tight'>
              Recipe Hub
            </h1>

            {/* Navigation Links */}
            <div className='flex items-center space-x-6 flex-1 pl-[400px]'>
              <NavLink
                to={"/"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
                    ? 'bg-white text-blue-600 shadow-md transform scale-105'
                    : 'text-white hover:bg-white/20 hover:scale-105'
                  }`
                }
              >
                Home
              </NavLink>
              <NavLink
                to={"/Recipes"}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
                    ? 'bg-white text-blue-600 shadow-md transform scale-105'
                    : 'text-white hover:bg-white/20 hover:scale-105'
                  }`
                }
              >
                Recipes
              </NavLink>
              <NavLink
                to={'/Categories'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
                    ? 'bg-white text-blue-600 shadow-md transform scale-105'
                    : 'text-white hover:bg-white/20 hover:scale-105'
                  }`
                }
              >
                Categories
              </NavLink>
             
              <NavLink to={"/Login"} className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
                  ? 'bg-white text-blue-600 shadow-md transform scale-105'
                  : 'text-white hover:bg-white/20 hover:scale-105'
                }`
              }>
                Login
              </NavLink>
              <NavLink to={"/SignUp"} className={({ isActive }) =>
                `px-4 py-2 rounded-lg font-medium transition-all duration-300 ${isActive
                  ? 'bg-white text-blue-600 shadow-md transform scale-105'
                  : 'text-white hover:bg-white/20 hover:scale-105'
                }`
              }>
                Sign Up
              </NavLink>
            </div>
          </nav>
        </div>
      </div>
    </>
  )
}

export default Navbar