import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const MealInfo = () => {
  const { mealid } = useParams();
  const [info, setInfo] = useState(null);

  useEffect(() => {
    const getInfo = async () => {
      const get = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealid}`);
      const jsonData = await get.json();
      console.log(jsonData.meals[0]);
      setInfo(jsonData.meals[0]);
    };

    if (mealid) {
      getInfo();
    }
  }, [mealid]); // ✅ mealid change hone par hi chalega

  return (
  <div className="min-h-screen bg-gradient-to-r from-orange-100 via-pink-100 to-yellow-100 flex justify-center items-center p-6">
  {
    !info ? (
      <p className="text-center text-lg text-gray-500 font-medium">Data Not Found</p>
    ) : (
      <div className="bg-white shadow-2xl rounded-2xl overflow-hidden max-w-6xl w-full grid md:grid-cols-2 gap-6 p-6">
        
        {/* Image Section */}
        <div className="flex justify-center items-center">
          <img
            src={info.strMealThumb}
            alt={info.strMeal}
            className="w-full h-[400px] object-cover rounded-xl shadow-md"
          />
        </div>

        {/* Content Section */}
        <div className="flex flex-col justify-center p-6 bg-gradient-to-b from-orange-50 to-white rounded-xl shadow-inner">
          <h1 className="text-4xl font-extrabold text-orange-600 mb-4">
            Recipe Detail
          </h1>

          <button className="bg-orange-500 hover:bg-orange-600 text-white font-semibold px-6 py-2 rounded-lg shadow-md transition-all mb-6 w-max">
            {info.strMeal}
          </button>

          <h3 className="text-2xl font-semibold text-pink-600 mb-3">
            Instructions
          </h3>

          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-justify">
            {info.strInstructions}
          </p>
        </div>
      </div>
    )
  }
</div>

  )
}

export default MealInfo;
