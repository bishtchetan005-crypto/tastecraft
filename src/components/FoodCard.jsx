import "./FoodCard.css";

function FoodCard({ item, showDetails = false }) {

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
    <div className="food-card">

      <img src={item.image} alt={item.name} />

      <div className="food-info">

        {/* Badge + Rating (Only Menu Page) */}

        {showDetails && (
          <div className="card-top">

            <span className="badge">
              {item.badge}
            </span>

            <p className="rating">
              {renderStars(item.rating)} {item.rating}
            </p>

          </div>
        )}

        <h3>{item.name}</h3>

        <p className="price">
          ₹ {item.price}
        </p>

        <p className="description">
          {item.description}
        </p>

        {/* Chef (Only Menu Page) */}

        {showDetails && (
          <p className="chef">
            👨‍🍳 Chef: {item.chef}
          </p>
        )}

        <button className="cart-btn">
          Add to Cart
        </button>

      </div>

    </div>
  );
}

export default FoodCard;