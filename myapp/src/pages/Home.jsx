import React, { useState } from 'react'
import"../pages/Home.css"
import Header from '../Header/Header'
import Explormenue from '../componants/ExplorMenue/Explormenue'
import Foodgisplay from '../Fooddisplay/Foodgisplay'
import Appdownload from '../componants/appdownload/Appdownload'

export default function Home() {
const[category,setcategory]=useState("All")

  return (
    <>
      <Header/>
      <Explormenue category={category} setcategory={setcategory}/>
      <Foodgisplay category={category}/>
      <Appdownload/>
    </>
  )
}
