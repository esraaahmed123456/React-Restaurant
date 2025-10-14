import React, { useContext } from "react";
import { Storecontext } from "../context/Storecontex";
import "../Fooditem/fooditem.css"; 
import { FaHeart } from "react-icons/fa";

const FavoritesPage = () => {
  const { favorites, removeFromFavorites, addtocart } =
    useContext(Storecontext);

  return (
    <div className="favorites-page" style={{ padding: "40px" }}>
      <h2 style={{ marginBottom: "30px" }}>❤️ Favourite product ❤️</h2>

      {favorites.length === 0 ? (
        <p style={{ fontSize: "18px" }}>there are no project</p>
      ) : (
        <div
          className="favorites-list"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "25px",
          }}
        >
          {favorites.map((item) => (
            <div key={item.id} className="food-item">
              <div className="food-item-imge-container">
                <FaHeart
                  color="red"
                  className="favorite-icon"
                  onClick={() => removeFromFavorites(item.id)}
                />
                <img
                  src={item.image}
                  alt={item.name}
                  className="food-item-imge"
                />
              </div>
              <div className="food-item-info">
                <div>
                  <p>{item.name}</p>
                  <p className="food-item-desc">{item.description}</p>
                </div>
                <p className="food-item-price">${item.price}</p>

              
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavoritesPage;
