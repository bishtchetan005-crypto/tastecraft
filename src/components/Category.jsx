import { useState } from "react";
import "./Category.css";

import FoodCard from "./FoodCard";
import foodData from "../data/foodData";

import chiken from "../assets/images/chiken.png";
import pizza from "../assets/images/pizza.png";
import desserts from "../assets/images/desserts.png";
import pasta from "../assets/images/pasta.png";
import drinks from "../assets/images/drinks.png";
import south from "../assets/images/south-indian.png";

function Category() {

  const categories = [
    {
      id: 1,
      name: "Chiken",
      image: chiken,
    },
    {
      id: 2,
      name: "Pizza",
      image: pizza,
    },
    {
      id: 3,
      name: "Desserts",
      image: desserts,
    },
    {
      id: 4,
      name: "Pasta",
      image: pasta,
    },
    {
      id: 5,
      name: "Drinks",
      image: drinks,
    },
    {
      id: 6,
      name: "South Indian",
      image: south,
    },
  ];

  const [selected, setSelected] = useState("Chiken");

  const filteredFood = foodData.filter(
    (item) => item.category === selected
  );

  return (
    <section className="category-section" id="menu">

      <h2>Choose Your Favourite Food</h2>

      <p className="sub-heading">
        Fresh • Hot • Delicious
      </p>

      {/* Categories */}

      <div className="category-container">

        {categories.map((item) => (

          <div
            key={item.id}
            className="category-card"
            onClick={() => setSelected(item.name)}
          >

            <div className="category-image">

              <img src={item.image} alt={item.name} />

              <div className="tooltip">
                 Click for more {item.name} dishes
              </div>

            </div>

            <h3>{item.name}</h3>

          </div>

        ))}

      </div>

      {/* Food Cards */}

      <div className="food-grid">

        {filteredFood.map((item) => (

        <FoodCard key={item.id} item={item} showDetails={false}/>

        ))}

      </div>

    </section>
  );
}

export default Category;