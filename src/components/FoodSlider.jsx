import { useState } from "react";
import "./FoodSlider.css";
import foodSliderData from "../data/foodSliderData";

function FoodSlider({ title, type }) {

  const foods = foodSliderData[type];

  const [startIndex, setStartIndex] = useState(0);


  // Next Button
  const nextSlide = () => {
    setStartIndex((prev) => (prev + 1) % foods.length);
  };

  // Previous Button
  const prevSlide = () => {
    setStartIndex((prev) => (prev - 1 + foods.length) % foods.length);
  };

  // Visible 4 Cards
  const visibleFoods = [];

  for (let i = 0; i < 4; i++) {
    visibleFoods.push(
      foods[(startIndex + i) % foods.length]
    );
  }

  const renderStars = (rating) => {

  const fullStars = Math.floor(rating);

  const emptyStars = 5 - fullStars;

  return (
    <>
      {"★".repeat(fullStars)}
      {"☆".repeat(emptyStars)}
    </>
  );

};

  return (

    <section className="food-slider">

      <div className="slider-header">
        <h2>{title}</h2>
      </div>

      <div className="slider-container">

        {/* Left Button */}

        <button
          className="slider-btn"
          onClick={prevSlide}
        >
          &#10094;
        </button>

        {/* Cards */}

        <div className="slider-grid">

          {visibleFoods.map((item) => (

            <div
              className="slider-card"
              key={item.id}
            >

              <img src={item.image} alt={item.name}/>

              <div className="card-top">
              <span className="badge">{item.badge}</span>

             <p className="rating">{renderStars(item.rating)} {item.rating}</p>
             </div>

              <h3>{item.name}</h3>

              <p className="slider-para">{item.para}</p>

              <p className="slider-price">{item.price}</p>

              <p className="slider-desc">{item.description}</p>

              

            </div>

          ))}

        </div>

        

        <button
          className="slider-btn"
          onClick={nextSlide}
        >
          &#10095;
        </button>

      </div>

      {/* Dots */}

      <div className="slider-dots">

        {foods.map((_, index) => (

          <span
            key={index}
            className={
              index === startIndex
                ? "dot active"
                : "dot"
            }
          ></span>

        ))}

      </div>

    </section>

  );

}

export default FoodSlider;