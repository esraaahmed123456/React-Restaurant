import React from "react";
import "../ExplorMenue/Explormenue.css";
import { menu_list } from "../../assets/assets";
export default function Explormenue({category,setcategory}) {
  return (
    <div className="explore-menue" id="explore-menue">
      <h1>Exploer our menue</h1>

      <p className="explore-menue-text">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Officiis,
        vitae?
      </p>
      <div className="explore-menue-list">
        {
        menu_list.map((item,index)=>{
            return(
                 <div  onClick={()=>setcategory(prev=>prev===item.menu_name?"All":item.menu_name)} key={index} className="explore-menue-list-items">
                 <img className={category===item.menu_name?"active":""} src={item.menu_image} alt="" />
                  <p>{item.menu_name}</p>
                </div>
            )
        })
        
        
        }
        </div>
        <hr />
    </div>
  );
}
