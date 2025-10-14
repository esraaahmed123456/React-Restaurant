import "../Fooditem/fooditem.css";
import { assets } from "../assets/assets";
import { useContext } from "react";
import { Storecontext } from "../context/Storecontex";
import { FaHeart } from "react-icons/fa";

const Fooditem = ({ id, name, price, description, image }) => {
  const {
    cartitems,
    addtocart,
    removefromcart,
    favorites,
    addToFavorites,
    removeFromFavorites,
  } = useContext(Storecontext);

  const isFavorite = favorites.some((item) => item.id === id);

  return (
    <div className="food-item">
      <div className="food-item-imge-container">
        {/* ❤️ أيقونة المفضلة */}
        <FaHeart
          onClick={() =>
            isFavorite
              ? removeFromFavorites(id)
              : addToFavorites({ id, name, price, description, image })
          }
          color={isFavorite ? "red" : "#ccc"}
          className="favorite-icon"
        />

        <img className="food-item-imge" src={image} alt={name} />

        {!cartitems[id] ? (
          <img
            className="add"
            onClick={() => addtocart(id)}
            src={assets.add_icon_white}
            alt="add"
          />
        ) : (
          <div className="food-item-counter">
            <img
              onClick={() => removefromcart(id)}
              src={assets.remove_icon_red}
              alt="remove"
            />
            <p>{cartitems[id]}</p>
            <img
              onClick={() => addtocart(id)}
              src={assets.add_icon_green}
              alt="add"
            />
          </div>
        )}
      </div>

      <div className="food-item-info">
        <div className="">
          <p>{name}</p>
          <img src={assets.rating_starts} alt="rating" />
        </div>
        <p className="food-item-desc">{description}</p>
        <p className="food-item-price">${price}</p>
      </div>
    </div>
  );
};

export default Fooditem;
