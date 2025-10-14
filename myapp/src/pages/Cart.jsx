import React, { useContext } from 'react'
import "../pages/Cart.css"
import { Storecontext } from '../context/Storecontex'
import Mainbutton, { Checkoutbtn, Checkoutbutton, WideButton } from '../custom/Mainbutton'
import { useNavigate } from 'react-router-dom'
const Cart = () => {
 const{cartitems,food_list,removefromcart,gettotalcartamount}=useContext(Storecontext)
  const navigate=useNavigate()
 return (
    <div>
      <div className="cart">
<div className="cart-items">
  <div className="cart-items-tittle">
    <p>Items</p>
    <p>Tittle</p>
    <p>Price</p>
    <p>Quantity</p>
    <p>Total</p>
    <p>Remove</p>
  </div>
  <br />
  <hr />
  {food_list.map((item,index)=>
  {
if(cartitems[item._id]>0){
  return(<div className='cart-items-tittle cart-items-item'>
    <img src={item.image} alt="" />
    <p>{item.name}</p>
    <p>${item.price}</p>
    <p>{cartitems[item._id]}</p>
      <p>${item.price*cartitems[item._id]}</p>
      <p onClick={()=>removefromcart(item._id)} style={{cursor:'pointer'}}>x</p>
     </div>)
}
  })}
</div>
<div className="cart-button">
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
 
  </div>
   <div className="cart-promo-code">
    <div>
      <p>if you have promo code, enter here</p>
      <div className='cart-promocode-input'> 
        <input type="text" placeholder='promo code'  style={{borderRight:"none", height:"42px", border:"2px solid tomato",width:"400px",marginTop:"10px"}}/>
       <Checkoutbtn>submit</Checkoutbtn>
      </div>
    </div>
  </div>

  </div>
<Checkoutbutton onClick={()=>navigate('/order')}>PORECEED TO CHECKOUT</Checkoutbutton>
      </div>
    </div>
  )
}

export default Cart
