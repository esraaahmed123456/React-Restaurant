import { createContext, useEffect, useState } from "react";
import { food_list } from "../assets/assets";

export const Storecontext = createContext(null);

const Storecontextprovider = (props) => {
  const [cartitems, setcartitems] = useState({});
  const [favorites, setFavorites] = useState([]);
const addToFavorites = (item) => {
  setFavorites((prev) => {
    if (prev.find((fav) => fav.id === item.id)) return prev; 
    return [...prev, item];
  });
};


const removeFromFavorites = (id) => {
  setFavorites((prev) => prev.filter((fav) => fav.id !== id));
};







  const addtocart = (itemId) => {
    if (!cartitems[itemId]) {
      setcartitems((prev) => ({ ...prev, [itemId]: 1 }));
    } else {
      setcartitems((prev) => ({ ...prev, [itemId]: prev[itemId] + 1 }));
    }
  };

  const removefromcart = (itemId) => {
    setcartitems((prev) => {
      if (prev[itemId] <= 1) {
        // نحذف العنصر من السلة لو بقى صفر
        const { [itemId]: _, ...rest } = prev;
        return rest;
      }
      return { ...prev, [itemId]: prev[itemId] - 1 };
    });
  };


  const gettotalcartamount = () => {
    let totalAmount = 0;
    for (const item in cartitems) {
      if (cartitems[item] > 0) {
        let iteminfo = food_list.find((product) => product._id === item);
        totalAmount += iteminfo.price * cartitems[item];
      }
    }
    return totalAmount;
  };

  const contextvalue = {
    food_list,
    cartitems,
    setcartitems,
    addtocart,
    removefromcart,
    gettotalcartamount,
    favorites,
  addToFavorites,
  removeFromFavorites,
  };

  return (
    <Storecontext.Provider value={contextvalue}>
      {props.children}
    </Storecontext.Provider>
  );
};

export default Storecontextprovider;
