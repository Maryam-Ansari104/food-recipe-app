import React from 'react'
import { NavLink } from 'react-router-dom'

const MealCards = ({ detail }) => {
  console.log(detail)
  return (
    <div className="flex flex-wrap gap-[21px] justify-center w-[90%] mx-auto mt-[44px]">
      {/* 🔹 parent container ko map ke bahar liya */}
      {!detail ? "" : detail.map((curItem, index) => {
        return (
          <div 
            key={index} 
            className="bg-white shadow-[0px_3px_3px_rgb(240,240,240)] rounded-[11px] w-[280px] overflow-hidden text-center"
          >
            {/* 🔹 Image with rounded top corners */}
            <img 
              className="w-full h-[270px] rounded-tl-[11px] rounded-tr-[11px] object-cover" 
              src={curItem.strMealThumb} 
              alt={curItem.strMeal} 
            />

            {/* 🔹 Meal Name */}
            <p className="font-semibold text-[18px] mt-3 mb-2">{curItem.strMeal}</p>
            <NavLink to={`/${curItem.idMeal}`}>  <button  className="w-[120px] mb-4 bg-orange-500 text-white text-[17px] rounded-[21px] py-[7px] cursor-pointer hover:bg-orange-600">
              Recipe  
            </button> </NavLink>

            {/* 🔹 Button */}
           
          </div>
        )
      })}
    </div>
  )
}

export default MealCards
