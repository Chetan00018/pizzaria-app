import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import pizzas from "../../data/Pizzadata";
import ingredients from "../../data/ingredients";

import { addToCart, updateCartItem } from "../../redux/createSlice";

import "./BuildPizza.css";

const BuildPizza = () => {
  const { id, cartId } = useParams();

  const dispatch = useDispatch();

  const navigate = useNavigate();

  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const pizza = pizzas.find((item) => item.id == id);

  const cartItems = useSelector((state) => state.cart.cartItems);

  const editItem = cartItems.find(
    (item) => item.cartId === cartId && item.userEmail === currentUser.email,
  );

  const [selected, setSelected] = useState([]);

  useEffect(() => {
    if (editItem) {
      setSelected(editItem.ingredients);
    }
  }, [editItem]);

  const handleSelect = (ingredient) => {
    const exist = selected.find((item) => item.id === ingredient.id);

    if (exist) {
      setSelected(selected.filter((item) => item.id !== ingredient.id));
    } else {
      setSelected([...selected, ingredient]);
    }
  };

  const ingredientsPrice = selected.reduce((sum, item) => sum + item.price, 0);

  const totalPrice = pizza.price + ingredientsPrice;

  const handleBuildPizza = () => {
    if (cartId) {
      dispatch(
        updateCartItem({
          cartId,
          ingredients: selected,
          ingredientsPrice,
          totalPrice,
        }),
      );
    } else {
      dispatch(
        addToCart({
          ...pizza,
          userEmail: currentUser.email,
          ingredients: selected,
          ingredientsPrice,
          totalPrice,
        }),
      );
    }

    navigate("/cart");
  };

  return (
    <div className="build-container">
      <h2 className="heading">Build Your Pizza</h2>

      <h3>{pizza.name}</h3>

      <h4>Base Price : ₹{pizza.price}</h4>

      <table>
        <thead>
          <tr>
            <th>Image</th>
            <th>Ingredient</th>
            <th>Price</th>
            <th>Add</th>
          </tr>
        </thead>

        <tbody>
          {ingredients.map((item) => (
            <tr key={item.id}>
              <td>
                <img src={item.image} alt={item.tname} width="70" />
              </td>

              <td>{item.tname}</td>

              <td>₹{item.price}</td>

              <td>
                <input
                  type="checkbox"
                  checked={selected.some((ing) => ing.id === item.id)}
                  onChange={() => handleSelect(item)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <h3>Ingredients Price : ₹{ingredientsPrice}</h3>

      <h2>Total Price : ₹{totalPrice}</h2>

      <button className="build-btn" onClick={handleBuildPizza}>
        {cartId ? "Update Pizza" : "Add To Cart"}
      </button>
    </div>
  );
};

export default BuildPizza;
