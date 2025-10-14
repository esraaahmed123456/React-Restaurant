import React from 'react'
import"../../componants/appdownload/appdowlaod.css"
import { assets } from '../../assets/assets';

const Appdownload = () => {
  return (
    <div className='app-download' id='app-download'>

      <p >  for better expriece download<span>Tomato app</span></p>
      <div className='app-download-plateform'>
      <img src={assets.play_store} alt="" />
       <img src={assets.play_store} alt="" />
       </div>
    </div>
  )
}

export default Appdownload
