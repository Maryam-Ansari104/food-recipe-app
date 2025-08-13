import React from 'react'
import Mainpage from './assets/Component/Mainpage'
import {Route,Routes} from 'react-router-dom'
import MealInfo from './assets/Component/MealInfo'

const App = () => {
  return (
   
  //  <Mainpage/>
  
        <Routes>
        <Route path='/' element={<Mainpage/>} />
        <Route path='/:mealid' element={<MealInfo/>} />
    </Routes>

   
  );
}

export default App
