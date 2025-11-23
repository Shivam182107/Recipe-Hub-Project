import React from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router';


const Login = () => {
  const {
    register,
    watch,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting }
  } = useForm();
  const navigate=useNavigate()
  function handelFormSubmit(data) {
    setTimeout(() => {
      console.log(data);
      let arr = JSON.parse(localStorage.getItem("User")) || []
      const isUserNameExist = arr.some(val => val.username == data.username);
      const isPasswordExist = arr.some(val => val.password == data.password)
      if (!isUserNameExist||!isPasswordExist) {
        !isUserNameExist &&setError("username", { message: `The cedentials are wrong ,incorect username` })
        !isPasswordExist&&setError("password", { message: `The cedentials are wrong ,incorect password` })
        return;
      }
      else {
        console .log("The user is successfully loged in ")
        navigate("/")
      }
      // localStorage.setItem("Login",JSON.stringify(data))
      // console.log("The Form Is submited ")
    }, 2000);

  }
  return (
    <>


      <div className="border-2 border-orange-300 rounded-lg p-6 max-w-md mx-auto mt-20 bg-white shadow-lg">
        <p className='text-center font-bold text-orange-600 text-xl mb-6'>Log in</p>
        <form onSubmit={handleSubmit(handelFormSubmit)}>

          <div className="mb-4">
            <label htmlFor="username" className="block text-gray-700 font-medium mb-2">Username</label>
            <input
              type="text"
              name="username"
              id="username"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your username"
              {...register("username", {
                required: { value: true, message: "This feild is required" },
                minLength: { value: 6, message: "Minimum length is 6" }
              })}
            />
            {errors.username && (
              <p className='text-red-500 text-sm mt-1'>{errors.username.message}</p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700 font-medium mb-2">Password</label>
            <input
              type="password"
              name="password"
              id="password"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              placeholder="Enter your password"
              {...register("password", {
                required: { value: true, message: "This feild is required" },
                minLength: { value: 6, message: "Minimum length is 6" }
              })}
            />
            {errors.password && (
              <p className='text-red-500 text-sm mt-1'>{errors.password.message}</p>
            )}
          </div>

          <div className="flex justify-between items-center mb-6">
            <span className="flex items-center">
              <input
                type="checkbox"
                name="remember"
                id="remember"
                className="h-4 w-4 text-orange-600 focus:ring-orange-500 border-gray-300 rounded"
              />
              <label htmlFor="remember" className="ml-2 text-gray-700"> Remember me </label>
            </span>
            <span>
              <p className="text-orange-600 hover:text-orange-700 cursor-pointer font-medium">Forgot Password?</p>
            </span>
          </div>

          <button
            type="submit"
            className="w-full bg-orange-600 text-white py-2 px-4 rounded-md hover:bg-orange-700 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition duration-200 font-medium"
            disabled={isSubmitting}
          >
            Log in
          </button>
        </form>
      </div>

    </>
  )

}

export default Login