import React from 'react'
import {WideButton}from '../custom/Mainbutton'
import "../Header/Header.css"
export default function Header() {
  return (
    <>
    <div className='header'>
        <div className='header-content'>
            <h2>Order your fav food and sweets </h2>
            <p>choose from menue what do you want to eat</p>
            <WideButton>View Menue</WideButton>

        </div>
      
    </div>
    </>
  )
}
