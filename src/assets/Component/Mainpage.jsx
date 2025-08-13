import React, { useState } from 'react'
import MealCards from './MealCards';
import { Link } from 'react-router-dom';

const Mainpage = () => {
  const [data, setData] = useState([]);
  const [search, setSearch] = useState("")
  const [msg, setMsg] = useState("")

  const handleInput=(e)=>{
      setSearch(e.target.value)
  }

  const myFun = async () =>{
    if(search == ""){
        setMsg(
          <div className="flex justify-center mt-6">
             <p className="bg-yellow-100 text-yellow-800 px-4 py-2 rounded-lg shadow-md text-center font-medium">
        Please Enter Something
      </p>
          </div>
          );
    }else {

         const get = await fetch (`https://www.themealdb.com/api/json/v1/1/search.php?s=${search}`);
    const jsonData = await get.json();

  //  console.log(jsonData.meals);
    setData(jsonData.meals || []);
    setMsg("")
  }
    }
 

 // console.log(data)
  return (
    <>
    <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-pink-500 to-yellow-500 drop-shadow-md tracking-wide text-center">
  🍽️ Food Recipe App
</h1>

    <div className='flex justify-center gap-[7px] mt-[22px]'> 
      
        <input className='w-[400px] p-[9px] text-[22px] border-none bg-[#e7e7e7] rounded-md' type="text" placeholder='Enter Dishes' onChange={handleInput} />
        <button onClick={myFun} className='w-[90px] bg-amber-500 text-white border-none text-[20px] rounded-md cursor-pointer'>Search</button>
      </div>
      <h4>{msg}</h4>

       

      <MealCards detail={data} />


      
    
    </>
  )
}

export default Mainpage
