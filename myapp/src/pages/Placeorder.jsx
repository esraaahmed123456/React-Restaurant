import React, { useContext } from 'react'
import"../pages/placeorder.css"
import { Storecontext } from '../context/Storecontex'
import { Checkoutbutton } from '../custom/Mainbutton'

export default function Placeorder() {
  const {gettotalcartamount}=useContext(Storecontext)
  return (
 
      
      <form className='place-order'>
        <div className="place-order-left">
           <p className='title'>Delivery Information</p>
           <div className="multi-fildes">
            <input type="text" placeholder='first-name' />
            <input type="text" placeholder='last-name' />
            
           </div>
           <input type="text" placeholder='email addres' />
           <input type="text" placeholder='Street' />
            <div className="multi-fildes">
            <input type="text" placeholder='city' />
            <input type="text" placeholder='state' />
           </div>
            <div className="multi-fildes">
            <input type="text" placeholder='zip code' />
            <input type="text" placeholder='last-countery' />
           </div>
           <input type="text" placeholder='phone' />
        </div>
        <div className="place-order-right">
  <div className="cart-total">
  <h2>Cart Total</h2>
  <div className="cart-total-details">
    <p>Subtotal</p>
    <p>{gettotalcartamount()}</p>
  </div>
  <hr/>
  <div className='cart-total-details'>
    <p>Delivery fee</p>
    <p>${2}</p>

  </div>
  <hr />
    <div className='cart-total-details'>
    <p>Total</p>
    <p>{gettotalcartamount()+2}</p>
  </div>
 
<Checkoutbutton style={{marginLeft:""}}>PORECEED TO PAYMENT</Checkoutbutton>
     
  </div>
        </div>
      </form>
 
  )
}
