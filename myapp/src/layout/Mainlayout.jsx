import React, { useState } from 'react'
import "../../node_modules/bootstrap/dist/css/bootstrap.min.css"
import "../../node_modules/bootstrap/dist/js/bootstrap.bundle.min.js"
import MyNavbar from '../componants/MyNavbar'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from '../pages/Home.jsx';
import Cart from '../pages/Cart.jsx';
import Sharedcomponants from '../componants/Sharedcomponants.jsx';
import "../assets/proj.css"
import Storecontextprovider from '../context/Storecontex.jsx';
import Footer from '../componants/Footer.jsx'
import Explormenue from '../componants/ExplorMenue/Explormenue.jsx';
import Appdownload from '../componants/appdownload/Appdownload.jsx';
import Login from '../Login/Login.jsx';
import Placeorder from '../pages/Placeorder.jsx';
import Search from '../componants/Searchfunction/Search.jsx';
import FavoritesPage from '../pages/FavoritesPage.jsx';

export default function Mainlayout() {
  const[showlogin,setshowlogin]=useState(false)
  return (
    <>
    {showlogin?<Login setshowlogin={setshowlogin}/>:<></>}
    <div className='main'>
     
   <BrowserRouter>
    <Storecontextprovider>
      <MyNavbar setshowlogin={setshowlogin}/>
      <Routes>
      <Route path='/' element={<Sharedcomponants/>}/>
        <Route index element={<Home/>}/>
          <Route path='/menue' element={<Explormenue/>}/>
            <Route path='/mobileapp' element={<Appdownload/>}/>
            <Route path='/contactus' element={<Appdownload/>}/>
             <Route path='/cart' element={<Cart/>}/>
               <Route path='/order' element={<Placeorder/>}/>
                 <Route path="/search" element={<Search/>} />
                 <Route path="/favorites" element={<FavoritesPage/>} />
      </Routes>
     {/* <Footer/> */}
      </Storecontextprovider>
      </BrowserRouter>
       
    </div>
      <Footer/>
      </>
  )
}
