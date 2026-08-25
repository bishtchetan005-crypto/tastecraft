import "./FamousDishes.css";
import famousDishData from "../data/famousDishData";

function FamousDishes() {
  return (
    <section className="famous-section">

      <div className="section-title">
        <h2>🌟 Our Famous Dishes</h2>
        <p>
          Discover our chef's most loved dishes prepared with fresh ingredients
          and unforgettable flavours.
        </p>
      </div>

      {famousDishData.map((dish, index) => (

        <div
          key={dish.id}
          className={`dish-row ${index % 2 !== 0 ? "reverse" : ""}`}
        >

          {/* Image */}

          <div className="dish-image">

            <img
              src={dish.image}
              alt={dish.name}
            />

          </div>

          {/* Content */}

          <div className="dish-content">

            <span className="tag">
              Chef's Special
            </span>

            <h2>{dish.name}</h2>

            <h3 className="dish-price">{dish.price}</h3>

            <p>{dish.description}</p>

            

          </div>

        </div>

      ))}

    </section>
  );
}

export default FamousDishes;