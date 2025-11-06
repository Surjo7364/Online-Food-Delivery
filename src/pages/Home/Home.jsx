import React from 'react'
import { useState } from 'react'
import './Home.css'
import Banner from '../../Components/Banner/Banner'
import ExploreMenu from '../../Components/ExploreMenu/ExploreMenu'
import FoodDisplay from '../../Components/FoodDisplay/FoodDisplay'
import Appdownload from '../../Components/AppDownload/Appdownload'
const Home = () => {
  const[category, setCategory] = useState("All");
  return (
    <div>
        < Banner />
        <ExploreMenu category={category} setCategory={setCategory}  />  
        <FoodDisplay category={category} />
        <Appdownload />
       
    </div>
  )
}

export default Home