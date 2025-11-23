import React from 'react'
import { useNavigate } from 'react-router'

const CategoryCard = ({ item }) => {
    const navigate=useNavigate();
    return (
        <>

            <div className='h-36 bg-white w-full flex flex-col justify-center items-center rounded-xl border-2 border-orange-300 shadow-md hover:shadow-orange-200 transition-all duration-300 cursor-pointer hover:border-orange-500 hover:bg-orange-600 group'
            onClick={()=>{
                navigate(`/RecipeByTag/${item}`)
            }}
            >
                <p className='text-orange-700 font-semibold text-lg capitalize group-hover:text-white transition-colors'>{item}</p>
                <div
                    className="h-1 bg-orange-500 rounded-full mt-2 group-hover:bg-white transition-all duration-300 w-8 group-hover:w-20"
                ></div>
            </div>

        </>
    )
}

export default CategoryCard