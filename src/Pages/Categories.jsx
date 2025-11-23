import { RecipeHubContext } from '@/api/RecipeHubContext'
import React, { lazy, useContext } from 'react'

const CategoryCard = lazy(() => import('@/components/CategoryCard'))
const Categories = () => {
  const { FetchedTags } = useContext(RecipeHubContext);
  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4 md:p-6 h-full w-full">
        {
          FetchedTags?.map(val => (
            <div
              key={val.id}
              className="animate-fade-in transition-transform duration-300 hover:scale-105 hover:shadow-lg"
            >
              <CategoryCard item={val} />
            </div>
          ))
        }
      </div>

    </>
  )
}

export default Categories