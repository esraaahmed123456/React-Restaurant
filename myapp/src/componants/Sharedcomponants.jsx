import React from 'react'
import MyNavbar from './MyNavbar'
import { Outlet } from 'react-router-dom'
import Footer from './Footer'

export default function Sharedcomponants() {
  return (
    <div>
      <MyNavbar/>
      <Outlet/>
      <Footer/>
    </div>
  )
}
