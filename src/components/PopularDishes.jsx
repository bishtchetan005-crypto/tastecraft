import "./PopularDishes.css";

function PopularDishes() {

  const dishes = [

    {
      id: 1,
      name: "Cheese Burger",
      price: "₹199",
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=900",
      description:
        "Juicy grilled beef patty layered with cheddar cheese, fresh lettuce, tomatoes and our signature sauce."
    },

    {
      id: 2,
      name: "Italian Pizza",
      price: "₹349",
      rating: 4.9,
      image: "https://th.bing.com/th/id/OIP.r6QNsFDrNL6nrOMhstm88gHaEO?w=293&h=180&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      description:
        "Wood-fired pizza topped with mozzarella, olives, basil leaves and rich tomato sauce."
    },

    {
      id: 3,
      name: "Creamy Pasta",
      price: "₹289",
      rating: 4.7,
      image: "https://th.bing.com/th/id/OIP.4fFPyMeMReDmu48_CwVtIgHaHa?w=208&h=208&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3",
      description:
        "Rich Alfredo pasta tossed with herbs, parmesan cheese and creamy garlic sauce."
    },

    {
      id: 4,
      name: "Chicken Steak",
      price: "₹449",
      rating: 4.9,
      image: "https://th.bing.com/th/id/OIP._YXOLtkTtcyVgk50RyRgpQHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3",
      description:
        "Tender grilled chicken steak served with roasted vegetables and pepper sauce."
    }

  ];

  return (

    <section className="popular-section">

      <h2>🔥 Popular Dishes</h2>

      <p className="popular-subtitle">
        Discover our most loved dishes prepared by expert chefs.
      </p>

      <div className="popular-grid">

        {dishes.map((item) => (

          <div
            className="popular-card"
            key={item.id}
          >

            <div className="popular-image">

              <img
                src={item.image}
                alt={item.name}
              />

              <span className="rating">
                ⭐ {item.rating}
              </span>

            </div>

            <div className="popular-content">

              <h3>{item.name}</h3>

              <p className="description">
                {item.description}
              </p>

              <div className="bottom-row">

                <span className="price">
                  {item.price}
                </span>

                <button>
                  Order Now
                </button>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>

  );

}

export default PopularDishes;