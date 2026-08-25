import "./MenuSection.css";
import menuData from "../data/menuData";

function MenuSection({ title, foods }) {

  // Agar galat key pass ho jaye to error na aaye
  const foodItems = menuData[foods] || [];

  return (
    <section className="menu-section">

      <div className="section-heading">
        <h2>{title}</h2>
      </div>

      <div className="menu-grid">

        {foodItems.map((item) => (

          <div
            className="menu-card"
            key={item.id}
          >

            <img
              src={item.image}
              alt={item.name}
              className="menu-image"
            />

            {/* Country sirf International Cuisine me show hogi */}
            {item.country && (
              <p className="country">
                {item.country}
              </p>
            )}

            <h3>{item.name}</h3>

            <p className="price">
              {item.price}
            </p>

            <p className="description">
              {item.description}
            </p>

            <button className="order-btn">
              Order Now
            </button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default MenuSection;