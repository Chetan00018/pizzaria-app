import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
  clearCart,
} from "../../redux/createSlice";

import "./Cart.css";

const Cart = () => {
  const dispatch = useDispatch();

  const cartItems = useSelector((state) => state.cart.cartItems);

  const pizzaTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );

  const ingredientTotal = cartItems.reduce(
    (sum, item) => sum + item.ingredientsPrice * item.quantity,
    0,
  );

  const grandTotal = pizzaTotal + ingredientTotal;

  return (
    <div className="cart-container">
      <div className="cart-left">
        <h2>My Cart</h2>

        {cartItems.length === 0 ? (
          <h3>Your Cart is Empty</h3>
        ) : (
          cartItems.map((item) => (
            <div className="cart-item" key={item.cartId}>
              <img src={item.image} alt={item.name} />

              <div className="cart-info">
                <h3>{item.name}</h3>

                <p>Base Price : ₹{item.price}</p>

                {item.ingredients.length > 0 && (
                  <>
                    <p>Ingredients :</p>

                    <small>
                      {item.ingredients.map((i) => i.tname).join(", ")}
                    </small>

                    <p>Ingredients Price : ₹{item.ingredientsPrice}</p>
                  </>
                )}

                <p>Total Price : ₹{item.totalPrice}</p>

                <Link to={`/buildpizza/${item.id}/${item.cartId}`}>
                  <button className="customize-cart-btn">Customize</button>
                </Link>
              </div>

              <div className="quantity-box">
                <button onClick={() => dispatch(decreaseQuantity(item.cartId))}>
                  -
                </button>

                <span>{item.quantity}</span>

                <button onClick={() => dispatch(increaseQuantity(item.cartId))}>
                  +
                </button>
              </div>

              <h3>₹{item.totalPrice * item.quantity}</h3>

              <button
                className="delete-btn"
                onClick={() => dispatch(removeFromCart(item.cartId))}
              >
                🗑
              </button>
            </div>
          ))
        )}
      </div>

      <div className="cart-right">
        <h2>The Total Amount</h2>

        <div className="row">
          <span>Pizza</span>

          <span>₹{pizzaTotal}</span>
        </div>

        <div className="row">
          <span>Ingredients</span>

          <span>₹{ingredientTotal}</span>
        </div>

        <hr />

        <div className="row total">
          <span>Total</span>

          <span>₹{grandTotal}</span>
        </div>

        <button className="pay-btn">Pay</button>

        <button className="clear-btn" onClick={() => dispatch(clearCart())}>
          Clear
        </button>
      </div>
    </div>
  );
};

export default Cart;
