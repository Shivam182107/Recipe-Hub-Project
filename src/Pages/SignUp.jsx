import { Minimize } from 'lucide-react'
import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router'

const SignUp = () => {
  const {
    register,
    watch,
    handleSubmit,
    formState:{errors},
    reset
  }=useForm()
  const navigate=useNavigate();
  const handleSignUp=(data)=>{
    console.log(data);
    const arr=JSON.parse(localStorage.getItem("User"))||[]
    arr.push(data)
    localStorage.setItem("User",JSON.stringify(arr))
    console.log("The Data is successfully submited ")
    navigate("/")
    reset();
  }
  return (

    <>


      <div className="border-2 border-orange-300 rounded-lg p-6 max-w-md mx-auto mt-14 bg-white shadow-lg">
        <p className='text-center font-bold text-orange-600 text-xl mb-6'>Sign Up</p>
        <form onSubmit={handleSubmit(handleSignUp)}>
          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-700 font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your username"
              {...register("username",{
                required:{value:true,message:"This feild id reuired"},
                minLength:{value:8,message:"Minimum length is 8"}
              })
              }
            />
            {errors.username&&<p className='text-red-600'>{errors.username.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="Email" className="block text-gray-700 font-medium mb-2">Email</label>
            <input
              type="email"
              name="Email"
              id="Email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your Email"
               {...register("Email",{
                required:{value:true,message:"This feild id reuired"},
                minLength:{value:8,message:"Minimum length is 8"}
              })
              }
            />
               {errors.Email&&<p className='text-red-600'>{errors.Email.message}</p>}
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your password"
                 {...register("password",{
                required:{value:true,message:"This feild id reuired"},
                minLength:{value:8,message:"Minimum length is 8"}
              })
              }
            />
             {errors.password&&<p className='text-red-600'>{errors.password.message}</p>}
          </div>

          {/* Sign up with Google section */}
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center justify-center w-full">
              <button
                type="button"
                className="flex items-center justify-center gap-3 w-full border border-gray-300 rounded-lg px-4 py-2 text-gray-700 hover:border-orange-400 hover:text-orange-600 hover:scale-105 hover-font=bold transition duration-200 font-medium"
              >          
                Sign up with Google
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition hover:scale-105 duration-200 font-medium"
          >
            Sign Up
          </button>
        </form>
      </div>
    </>
  )
}

export default SignUp