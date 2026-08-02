import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link } from "react-router-dom";

import pizzas from "../../data/Pizzadata";
import { addToCart } from "../../redux/createSlice";

import "./OrderPizza.css";

const OrderPizza = () => {
  const [pizzaData] = useState(pizzas);

  const dispatch = useDispatch();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const handleAddToCart = (pizza) => {
    dispatch(
      addToCart({
        ...pizza,
        userEmail: currentUser.email,
        ingredients: [],
        ingredientsPrice: 0,
        totalPrice: pizza.price,
      }),
    );

    alert(`${pizza.name} added to cart`);
  };

  return (
    <div className="order-container">
      <div className="pizza-list">
        {pizzaData.map((pizza) => (
          <div className="pizza-card" key={pizza.id}>
            <div className="left-section">
              <h2>{pizza.name}</h2>

              <div
                className={`type-box ${
                  pizza.type === "veg" ? "veg" : "nonveg"
                }`}
              ></div>

              <p className="price">₹{pizza.price}</p>
            </div>

            <div className="middle-section">
              <p className="description">{pizza.description}</p>

              <h4>Ingredients</h4>

              <p>{pizza.ingredients.join(", ")}</p>

              <h4>Toppings</h4>

              <p>{pizza.topping.join(", ")}</p>
            </div>

            <div className="right-section">
              <img src={pizza.image} alt={pizza.name} />

              <button
                className="add-btn"
                onClick={() => handleAddToCart(pizza)}
              >
                Add To Cart
              </button>

              <Link to={`/buildpizza/${pizza.id}`}>
                <button className="customize-btn">Customize</button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderPizza;
