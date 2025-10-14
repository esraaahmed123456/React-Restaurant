import React, { useState } from "react";
import { food_list } from "../../assets/assets";

const Search = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredFoods = food_list.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "40px" }}>
      <h2>Search about what do you want🔍</h2>

      <input
        type="text"
        placeholder="search product.."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginTop: "20px",
          borderRadius: "10px",
          border: "1px solid #ccc",
        }}
      />

      <div style={{ marginTop: "30px", display: "flex", flexWrap: "wrap", gap: "20px" }}>
        {filteredFoods.length > 0 ? (
          filteredFoods.map((item) => (
            <div
              key={item._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                width: "150px",
                textAlign: "center",
              }}
            >
              <img src={item.image} alt={item.name} width="100%" />
              <h4>{item.name}</h4>
              <p>${item.price}</p>
            </div>
          ))
        ) : (
          <p>لا يوجد نتائج مطابقة.</p>
        )}
      </div>
    </div>
  );
};

export default Search;
