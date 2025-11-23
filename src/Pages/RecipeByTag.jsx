import { SearchByTagName } from '@/api/RecipeApi'
import { useQuery } from '@tanstack/react-query'
import { Heading1 } from 'lucide-react'
import React, { lazy, Suspense } from 'react'
import { useParams } from 'react-router'
const RecipeCard = lazy(() => import('@/components/RecipeCard'))
const RecipeByTag = () => {
    const { Tag } = useParams();
    const { data, isLoading, isError, error } = useQuery({
        queryKey: ["TagResults", Tag],
        queryFn: () => SearchByTagName(Tag),
        staleTime: 1000 * 60 * 5
    })
    return (
        <>
            <h1 className="text-4xl font-bold text-gray-900 mt-4 mb-4 text-center">
                Recipes By Tag <span className="text-orange-600 capitalize">{Tag}</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 mb-8 text-center">
                Explore the best handpicked recipes from the <strong className=" text-center text-orange-600">{Tag}</strong> category.
            </p>
            <Suspense fallback={<h1 className='text-4xl text-center'>Loading....</h1>}>

                <div className='grid grid-cols-3 gap-4 pl-8 pr-8 mt-12 pb-4'>
                    {
                        data?.recipes?.map(val => (
                            <RecipeCard item={val} />
                        ))
                    }
                </div>
            </Suspense>
        </>
    )
}

export default RecipeByTag